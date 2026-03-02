/**
 * Пример: работа с профилями
 *
 * Создание профиля физлица, профиля юрлица,
 * обновление и получение данных.
 */

import { FeClient } from 'feintegration';

const client = new FeClient({
  username: "testuser",
  password: "testuser",
});

async function main() {
  // Создать профиль физлица (для ru/рф доменов)
  const fiz = await client.createProfile({
    p_name: 'Иванов Иван',
    fioa: 'Ivan A Ivanov',
    fior: 'Иванов Иван Александрович',
    email: 'ivan@example.com',
    phone: '+7 495 1234567',
    country: 'RU',
    passport: '12 34 567890, выдан ОВД №1, 01.07.2003',
    bdate: '01.01.1990',
    addressr: '123456, г. Москва, ул. Примерная, д.1, кв.1',
  });
  console.log('Профиль физлица создан, ID:', fiz.profileid);

  // Создать профиль юрлица (для ru/рф доменов)
  const jur = await client.createProfile({
    p_name: 'ООО Пример',
    fioa: 'Example LLC',
    orgnamer: 'ООО "Пример"',
    orgnamea: 'Example LLC',
    inn: '1234567890',
    kpp: '123456789',
    uraddress: '123456, г. Москва, ул. Юридическая, д.1',
    postaddress: '123456, г. Москва, ул. Почтовая, д.2',
    email: 'info@example.com',
    phone: '+7 495 9876543',
    country: 'RU',
  });
  console.log('Профиль юрлица создан, ID:', jur.profileid);

  // Создать профиль для международных доменов
  const intl = await client.createProfile({
    p_name: 'Smith John',
    fioa: 'John Smith',
    email: 'john@example.com',
    phone: '+1 555 1234567',
    country: 'US',
    addressa: '123 Main St, Apt 4',
    pindex: '10001',
    ptown: 'New York',
    region: 'NY',
  });
  console.log('Международный профиль создан, ID:', intl.profileid);

  // Получить данные профиля
  const profile = await client.getProfile({ profileid: fiz.profileid });
  console.log('\nДанные профиля:');
  console.log(`  Имя: ${profile.fior}`);
  console.log(`  Email: ${profile.email}`);
  console.log(`  Телефон: ${profile.phone}`);

  // Обновить профиль
  await client.updateProfile({
    profileid: Number(fiz.profileid),
    phone: '+7 495 7777777',
    email: 'newemail@example.com',
  });
  console.log('\nПрофиль обновлен');
}

main().catch(console.error);
