/**
 * Пример: базовое использование FeClient
 *
 * Авторизация, получение зон, проверка домена и регистрация.
 */

import { FeClient, FeError, FeInsufficientFundsError, FeDomainUnavailableError } from 'feintegration';

const client = new FeClient({
  username: "testuser",
  password: "testuser",
});

async function main() {
  // 1. Авторизация (необязательно, произойдет автоматически)
  const { sessid } = await client.login();
  console.log('Авторизация успешна, sessid:', sessid);

  // 2. Получить доступные зоны и цены
  const { zones } = await client.getZones();
  console.log('Доступные зоны:');
  for (const zone of zones) {
    console.log(`  .${zone.zone} - регистрация: ${zone.price} руб., продление: ${zone.renew} руб.`);
  }

  // 3. Проверить доступность домена
  const domainName = 'example-test-domain.ru';
  const { answer } = await client.whois({ domainname: domainName });
  console.log(`Домен ${domainName}: ${answer === 'domain available' ? 'доступен' : 'занят'}`);

  if (answer !== 'domain available') {
    console.log('Домен занят, регистрация невозможна.');
    return;
  }

  // 4. Создать профиль регистранта (физлицо)
  const { profileid } = await client.createProfile({
    p_name: 'Иванов',
    fioa: 'Ivan A Ivanov',
    fior: 'Иванов Иван Александрович',
    email: 'ivan@example.com',
    phone: '+7 495 1234567',
    country: 'RU',
    passport: '12 34 567890, выдан ОВД №1, 01.07.2003',
    bdate: '01.01.1990',
    addressr: '123456, г. Москва, ул. Примерная, д.1, кв.1',
  });
  console.log('Профиль создан, ID:', profileid);

  // 5. Зарегистрировать домен
  // try {
  //   const { domainid } = await client.registerDomain({
  //     domainname: domainName,
  //     profileid,
  //     org: '0', // физлицо
  //     ns1: 'ns1.example.com',
  //     ns2: 'ns2.example.com',
  //   });
  //   console.log('Домен зарегистрирован, ID:', domainid);
  // } catch (err) {
  //   if (err instanceof FeInsufficientFundsError) {
  //     console.error('Недостаточно средств на балансе');
  //   } else if (err instanceof FeDomainUnavailableError) {
  //     console.error('Домен стал недоступен');
  //   } else if (err instanceof FeError) {
  //     console.error('Ошибка API:', err.code, err.apiMessage);
  //   } else {
  //     throw err;
  //   }
  // }
}

main().catch(console.error);
