/**
 * Пример: обработка ошибок
 *
 * Демонстрация различных типов ошибок и как с ними работать.
 */

import {
  FeClient,
  FeError,
  FeSessionError,
  FeAuthError,
  FeProfileError,
  FeInsufficientFundsError,
  FeDomainUnavailableError,  FeProfileDataError,  FeNetworkError,
} from "feintegration";

const client = new FeClient({
  username: "testuser",
  password: "testuser",
});

async function main() {
  // Пример 1: перехват конкретной ошибки
  try {
    await client.registerDomain({
      domainname: "example.ru",
      profileid: "12345",
      org: "0",
      ns1: "ns1.example.com",
      ns2: "ns2.example.com",
    });
  } catch (err) {
    if (err instanceof FeInsufficientFundsError) {
      console.error("Пополните баланс для регистрации домена");
    } else if (err instanceof FeDomainUnavailableError) {
      console.error("Этот домен уже занят, выберите другой");    } else if (err instanceof FeProfileDataError) {
      console.error('Ошибка в данных профиля:', err.apiMessage);    } else if (err instanceof FeProfileError) {
      console.error("Проверьте правильность профиля:", err.apiMessage);
    } else if (err instanceof FeError) {
      console.error(`Ошибка API [код ${err.code}]: ${err.apiMessage}`);
    } else {
      throw err;
    }
  }

  // Пример 2: сетевые ошибки
  const badClient = new FeClient({
    baseUrl: "https://nonexistent.example.com/",
    username: "test",
    password: "test",
  });

  try {
    await badClient.login();
  } catch (err) {
    if (err instanceof FeNetworkError) {
      console.error("Нет связи с сервером API:", err.message);
      console.error("Причина:", err.cause);
    }
  }

  // Пример 3: неверные учетные данные
  const wrongPassClient = new FeClient({
    baseUrl: "https://my.fe.ru/apiferu/",
    username: "ivan",
    password: "wrong",
  });

  try {
    await wrongPassClient.login();
  } catch (err) {
    if (err instanceof FeAuthError) {
      console.error("Неверный логин или пароль");
    } else if (err instanceof FeError) {
      console.error("Ошибка авторизации:", err.apiMessage);
    }
  }

  // Пример 4: общий обработчик для любых ошибок API
  try {
    await client.getDomainInfo({ domainid: "999999" });
  } catch (err) {
    if (err instanceof FeError) {
      switch (err.code) {
        case "2":
          console.error(
            "Сессия истекла (не должно случиться, клиент повторяет автоматически)",
          );
          break;
        case "3":
          console.error("Проблема с логином");
          break;
        case "4":
          console.error("Домен или профиль не найден");
          break;
        default:
          console.error(`Неизвестная ошибка [${err.code}]: ${err.apiMessage}`);
      }
    }
  }
}

main().catch(console.error);
