import { FeTransport } from './transport.js';
import { AuthModule } from './modules/auth.js';
import { ZonesModule } from './modules/zones.js';
import { ProfilesModule } from './modules/profiles.js';
import { DomainsModule } from './modules/domains.js';
import type {
  FeClientConfig,
  AuthResult,
  NewAccResult,
  GetZonesResult,
  NewProfileParams,
  NewProfileResult,
  ChangeProfileParams,
  GetProfileParams,
  GetProfileResult,
  DomRegParams,
  DomRegResult,
  GetDomainsResult,
  GetDomainInfoParams,
  GetDomainInfoResult,
  ChangeNsParams,
  DomRenewParams,
  DomGetAuthCodeParams,
  DomGetAuthCodeResult,
  DomTurnPrivacyParams,
  DomTurnPrivacyResult,
  DomChangeAdminParams,
  DomTransferInParams,
  DomTransferInResult,
  WhoisParams,
  WhoisResult,
  GetBalanceResult,
} from './types.js';

/**
 * Основной клиент для работы с API fe.ru.
 *
 * Объединяет все модули (авторизация, зоны, профили, домены)
 * через единый интерфейс. Управление сессией происходит автоматически.
 *
 * @example
 * const client = new FeClient({
 *   username: 'ivan',
 *   password: 'secret',
 * });
 *
 * await client.login();
 * const { zones } = await client.getZones();
 */
export class FeClient {
  private readonly auth: AuthModule;
  private readonly zones: ZonesModule;
  private readonly profiles: ProfilesModule;
  private readonly domains: DomainsModule;
  private readonly transport: FeTransport;

  constructor(config: FeClientConfig) {
    this.transport = new FeTransport(
      config.baseUrl ?? 'https://my.fe.ru/apiferu/',
      config.username,
      config.password,
      config.hostname ?? 'my.fe.ru',
    );

    this.auth = new AuthModule(this.transport);
    this.zones = new ZonesModule(this.transport);
    this.profiles = new ProfilesModule(this.transport);
    this.domains = new DomainsModule(this.transport);
  }

  // Авторизация и аккаунты

  /** Авторизует клиент и сохраняет sessid. Вызывается автоматически при первом запросе. */
  login(): Promise<AuthResult> {
    return this.auth.login();
  }

  /** Создает новый аккаунт (договор). */
  createAccount(username: string, password: string, hostname: string): Promise<NewAccResult> {
    return this.auth.createAccount(username, password, hostname);
  }

  // Зоны

  /** Возвращает список доступных зон с ценами. */
  getZones(): Promise<GetZonesResult> {
    return this.zones.getZones();
  }

  // Профили

  /** Создает новый профиль регистранта. */
  createProfile(params: NewProfileParams): Promise<NewProfileResult> {
    return this.profiles.createProfile(params);
  }

  /** Обновляет существующий профиль. */
  updateProfile(params: ChangeProfileParams): Promise<void> {
    return this.profiles.updateProfile(params);
  }

  /** Получает данные профиля по ID. */
  getProfile(params: GetProfileParams): Promise<GetProfileResult> {
    return this.profiles.getProfile(params);
  }

  // Домены

  /** Регистрирует домен на 1 год. */
  registerDomain(params: DomRegParams): Promise<DomRegResult> {
    return this.domains.registerDomain(params);
  }

  /** Возвращает список всех доменов аккаунта. */
  getDomains(): Promise<GetDomainsResult> {
    return this.domains.getDomains();
  }

  /** Возвращает подробную информацию о домене. */
  getDomainInfo(params: GetDomainInfoParams): Promise<GetDomainInfoResult> {
    return this.domains.getDomainInfo(params);
  }

  /** Смена NS-серверов для домена. */
  changeNameservers(params: ChangeNsParams): Promise<void> {
    return this.domains.changeNameservers(params);
  }

  /** Продление домена на 1 год. */
  renewDomain(params: DomRenewParams): Promise<void> {
    return this.domains.renewDomain(params);
  }

  /** Получить код авторизации (authcode) для переноса домена. */
  getAuthCode(params: DomGetAuthCodeParams): Promise<DomGetAuthCodeResult> {
    return this.domains.getAuthCode(params);
  }

  /** Включить/выключить WHOIS-privacy для домена. */
  togglePrivacy(params: DomTurnPrivacyParams): Promise<DomTurnPrivacyResult> {
    return this.domains.togglePrivacy(params);
  }

  /** Смена администратора (контактного лица) для домена. */
  changeAdmin(params: DomChangeAdminParams): Promise<void> {
    return this.domains.changeAdmin(params);
  }

  /** Подать заявку на перенос домена к FE.RU. */
  transferDomain(params: DomTransferInParams): Promise<DomTransferInResult> {
    return this.domains.transferDomain(params);
  }

  /** Проверить доступность домена для регистрации. */
  whois(params: WhoisParams): Promise<WhoisResult> {
    return this.domains.whois(params);
  }

  /** Получить баланс лицевого счета в рублях. */
  getBalance(): Promise<GetBalanceResult> {
    return this.domains.getBalance();
  }

  // Утилиты

  /** Сбросить сессию. Следующий запрос вызовет повторную авторизацию. */
  logout(): void {
    this.transport.clearSessid();
  }

  /** true, если клиент в данный момент хранит активный sessid. */
  get isAuthenticated(): boolean {
    return this.transport.getSessid() !== null;
  }
}
