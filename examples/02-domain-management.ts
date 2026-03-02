/**
 * Пример: управление доменами
 *
 * Получение списка доменов, информации о домене,
 * смена NS-серверов, продление, authcode.
 */

import { FeClient, DomainStatus } from 'feintegration';

const client = new FeClient({
  username: "testuser",
  password: "testuser",
});

async function main() {
  // Получить список всех доменов
  const { domains, number } = await client.getDomains();
  console.log(`Всего доменов: ${number}`);

  for (const domain of domains) {
    const statusText = {
      [DomainStatus.NotRegistered]: 'не зарегистрирован',
      [DomainStatus.Registered]: 'зарегистрирован',
      [DomainStatus.PendingPayment]: 'ожидает оплаты',
      [DomainStatus.PendingRegistration]: 'ожидает регистрации',
      [DomainStatus.TransferInProgress]: 'перенос',
      [DomainStatus.TransferredAway]: 'унесен',
      [DomainStatus.Blocked]: 'заблокирован',
    }[domain.status];

    console.log(`  ${domain.domainname} [${statusText}] до ${domain.paidtill}`);
  }

  // Подробная информация о домене
  if (domains.length > 0 && domains[0].domainid) {
    const info = await client.getDomainInfo({
      domainid: String(domains[0].domainid),
    });

    console.log(`\nИнформация о ${info.domainname}:`);
    console.log(`  Профиль: ${info.profileid}`);
    console.log(`  NS1: ${info.ns1 ?? 'не задан'}`);
    console.log(`  NS2: ${info.ns2 ?? 'не задан'}`);
  }

  // Смена NS-серверов
  // await client.changeNameservers({
  //   domainname: 'example.ru',
  //   domainid: '12345',
  //   ns1: 'ns1.newhost.ru',
  //   ns2: 'ns2.newhost.ru',
  // });

  // Продление домена на 1 год (по имени)
  // await client.renewDomain({ domainname: 'example.ru' });

  // Получить authcode для переноса
  // const { authcode } = await client.getAuthCode({
  //   domainname: 'example.ru',
  //   domainid: '12345',
  // });
  // console.log('Код переноса:', authcode);

  // Включить WHOIS-privacy
  // const { privacy } = await client.togglePrivacy({
  //   domainname: 'example.com',
  //   domainid: '12345',
  //   privacy: '1',
  // });
  // console.log('Privacy:', privacy === '1' ? 'включено' : 'выключено');
}

main().catch(console.error);
