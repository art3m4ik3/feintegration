// Конфигурация клиента

export interface FeClientConfig {
  /**
   * Полный URL сервера API fe.ru.
   * @default "https://my.fe.ru/apiferu/"
   */
  baseUrl?: string;
  /** Логин аккаунта */
  username: string;
  /** Пароль аккаунта */
  password: string;
  /**
   * Hostname для авторизации.
   * @default "my.fe.ru"
   */
  hostname?: string;
}

// Статус домена

export enum DomainStatus {
  /** Не зарегистрирован */
  NotRegistered = 0,
  /** Зарегистрирован */
  Registered = 1,
  /** Не зарегистрирован, ожидает оплаты */
  PendingPayment = 2,
  /** Оплачен, ожидает регистрации */
  PendingRegistration = 3,
  /** В процессе переноса */
  TransferInProgress = 4,
  /** Унесен от регистратора */
  TransferredAway = 5,
  /** Заблокирован */
  Blocked = 6,
}

// Общие типы

export interface Zone {
  /** Название зоны, например "ru" или "рф" */
  zone: string;
  /** Цена регистрации в рублях (строка) */
  price: string;
  /** Цена продления в рублях (строка) */
  renew: string;
  /** Минимальный период регистрации в годах */
  minperiod: string;
}

export interface Domain {
  domainname: string;
  /** Числовой ID домена */
  domainid?: number;
  /** ID профиля, привязанного к домену */
  profileid?: number;
  /** Дата регистрации "ДД.ММ.ГГГГ" */
  created: string;
  /** Дата окончания "ДД.ММ.ГГГГ" */
  paidtill?: string;
  status: DomainStatus;
}

/** Пара NS-записи: хост + опциональный glue IP */
export interface NsRecord {
  ns: string;
  /** Glue IP адрес (требуется, если NS находится под регистрируемым доменом) */
  ip?: string;
}

// Данные профиля

/** Полные данные профиля для создания/обновления/получения. */
export interface ProfileData {
  /** Название профиля */
  p_name?: string;
  /** ФИО латиницей (обязательно для всех доменов) */
  fioa?: string;
  /** ФИО кириллицей, только физлицо (ru/рф/su) */
  fior?: string;
  /** Почтовый адрес на русском, только физлицо (ru/рф/su) */
  addressr?: string;
  /** Почтовый адрес латиницей, международные домены */
  addressa?: string;
  /** Название организации на русском (ru/рф/su, юрлицо) */
  orgnamer?: string;
  /** Название организации латиницей (юрлицо) */
  orgnamea?: string;
  /** ИНН (ru/рф/su, юрлицо) */
  inn?: string;
  /** КПП (ru/рф/su, юрлицо) */
  kpp?: string;
  /** Юридический адрес (ru/рф/su, юрлицо) */
  uraddress?: string;
  /** Почтовый адрес (ru/рф/su, юрлицо) */
  postaddress?: string;
  /** Паспортные данные, только физлицо (ru/рф/su) */
  passport?: string;
  /** E-mail, обязательно для всех доменов */
  email?: string;
  /** Телефон, обязательно для всех доменов */
  phone?: string;
  /** Факс, необязательно */
  fax?: string;
  /** Почтовый индекс, международные домены */
  pindex?: string;
  /** Город латиницей, международные домены */
  ptown?: string;
  /** Регион латиницей, международные домены */
  region?: string;
  /** Двухбуквенный код страны ISO, обязательно для всех доменов */
  country?: string;
  /** Банковские реквизиты (пока не используется API) */
  bank?: string;
  /** Дата рождения "ДД.ММ.ГГГГ", только физлицо (ru/рф/su) */
  bdate?: string;
  /** ОГРН (ru/рф/su, юрлицо, необязательно) */
  ogrn?: string;
}

// Параметры методов

export interface AuthParams {
  username: string;
  password: string;
  hostname: string;
}

export interface NewAccParams {
  username: string;
  password: string;
  hostname: string;
}

export type NewProfileParams = ProfileData;

export interface ChangeProfileParams extends ProfileData {
  profileid: number;
}

export interface GetProfileParams {
  profileid: string;
  /** Кодировка: 0 = win1251, 1 = utf-8. Библиотека всегда использует 1. */
  codepage?: string;
}

export interface DomRegParams {
  domainname: string;
  /** ID профиля владельца */
  profileid: string;
  /** Билл-контакт для международных доменов */
  profileid2?: string;
  /** Админ-контакт для международных доменов */
  profileid3?: string;
  /** Тех.-контакт для международных доменов */
  profileid4?: string;
  /**
   * Проверять ли профиль перед регистрацией.
   * @default "1"
   */
  testprofile?: '0' | '1';
  /** "1" = юрлицо, "0" = физлицо */
  org: '0' | '1';
  ns1: string;
  ns1ip?: string;
  ns2: string;
  ns2ip?: string;
  ns3?: string;
  ns3ip?: string;
  ns4?: string;
  ns4ip?: string;
}

export interface ChangeNsParams {
  domainname: string;
  domainid: string;
  ns1: string;
  ns1ip?: string;
  ns2: string;
  ns2ip?: string;
  ns3?: string;
  ns3ip?: string;
  ns4?: string;
  ns4ip?: string;
  ns5?: string;
  ns5ip?: string;
  ns6?: string;
  ns6ip?: string;
  ns7?: string;
  ns7ip?: string;
  ns8?: string;
  ns8ip?: string;
}

export interface GetDomainInfoParams {
  domainid: string;
}

export interface DomRenewParams {
  /**
   * ID домена. Передайте "0", чтобы продлить по имени домена.
   * @default "0"
   */
  domainid?: string;
  domainname: string;
}

export interface DomGetAuthCodeParams {
  domainname?: string;
  domainid?: string;
}

export interface DomTurnPrivacyParams {
  domainname?: string;
  domainid?: string;
  /** "1" = включить, "0" = выключить */
  privacy: '0' | '1';
}

export interface DomChangeAdminParams {
  domainname?: string;
  domainid?: string;
  /** ID нового профиля владельца */
  newprofileid: string;
  /** Новый билл-контакт (международные домены) */
  newprofileid2?: string;
  /** Новый админ-контакт (международные домены) */
  newprofileid3?: string;
  /** Новый тех.-контакт (международные домены) */
  newprofileid4?: string;
}

export interface DomTransferInParams {
  domainname: string;
  /** ID профиля владельца */
  profileid: string;
  /** Билл-контакт для международных доменов */
  profileid2?: string;
  /** Админ-контакт для международных доменов */
  profileid3?: string;
  /** Тех.-контакт для международных доменов */
  profileid4?: string;
  /** "1" = юрлицо, "0" = физлицо */
  org: '0' | '1';
  authcode: string;
}

export interface WhoisParams {
  domainname: string;
}

// Типы ответов

export interface AuthResult {
  sessid: string;
}

export interface NewAccResult {
  sessid: string;
}

export interface GetZonesResult {
  zones: Zone[];
}

export interface NewProfileResult {
  profileid: string;
}

export interface GetProfileResult extends ProfileData {
  profileid: string;
}

export interface DomRegResult {
  domainid: string;
}

export interface GetDomainInfoResult {
  domainname: string;
  profileid: string;
  status: DomainStatus;
  ns1?: string;
  ns1ip?: string;
  ns2?: string;
  ns2ip?: string;
  ns3?: string;
  ns3ip?: string;
  ns4?: string;
  ns4ip?: string;
  ns5?: string;
  ns5ip?: string;
  ns6?: string;
  ns6ip?: string;
  ns7?: string;
  ns7ip?: string;
  ns8?: string;
  ns8ip?: string;
  /** Ошибка, возникшая при регистрации (если есть) */
  error?: string;
}

export interface GetDomainsResult {
  domains: Domain[];
  /** Общее количество доменов в списке */
  number: number;
}

export interface DomGetAuthCodeResult {
  authcode: string;
}

export interface DomTurnPrivacyResult {
  /** Текущее состояние privacy: "1" = включено, "0" = выключено */
  privacy: string;
}

export interface DomTransferInResult {
  domainid: string;
}

export interface GetBalanceResult {
  /** Баланс в рублях */
  balance: string;
}

export type WhoisAnswer = 'domain available' | 'domain not available';

export interface WhoisResult {
  answer: WhoisAnswer;
}

// Внутренние типы API

/** JSON-тело запроса к API */
export interface RawRequestBody {
  func: string;
  params: Record<string, unknown>;
}

/** Минимальная структура ответа API */
export interface RawApiResponse {
  result: string | number;
  error?: string;
  [key: string]: unknown;
}
