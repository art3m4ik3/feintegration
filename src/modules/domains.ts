import { FeTransport } from '../transport.js';
import { DomainStatus } from '../types.js';
import type {
  RawApiResponse,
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
} from '../types.js';

/**
 * Модуль работы с доменами: регистрация, управление, продление,
 * перенос, whois и баланс.
 */
export class DomainsModule {
  constructor(private readonly transport: FeTransport) {}

  /**
   * Регистрирует домен на 1 год.
   *
   * @param params - Имя домена, ID профилей, NS-записи и т.д.
   * @returns ID зарегистрированного домена.
   */
  async registerDomain(params: DomRegParams): Promise<DomRegResult> {
    const data = await this.transport.authenticatedRequest<RawApiResponse>(
      'domreg_profile',
      {
        testprofile: '1',
        ...params,
      } as Record<string, unknown>,
    );

    return { domainid: data.domainid as string };
  }

  /**
   * Возвращает список всех доменов на аккаунте.
   */
  async getDomains(): Promise<GetDomainsResult> {
    const data = await this.transport.authenticatedRequest<RawApiResponse>('getdomains', {});

    // API возвращает пустой массив [], если доменов нет
    if (Array.isArray(data)) {
      return { domains: [], number: 0 };
    }

    return {
      domains: data.domains as GetDomainsResult['domains'],
      number: data.number as number,
    };
  }

  /**
   * Возвращает подробную информацию о домене.
   *
   * @param params - Должен содержать domainid.
   */
  async getDomainInfo(params: GetDomainInfoParams): Promise<GetDomainInfoResult> {
    const data = await this.transport.authenticatedRequest<RawApiResponse>(
      'getdomaininfo',
      params as unknown as Record<string, unknown>,
    );

    return {
      domainname: data.domainname as string,
      profileid: data.profileid as string,
      status: Number(data.status) as DomainStatus,
      ns1: data.ns1 as string | undefined,
      ns1ip: data.ns1ip as string | undefined,
      ns2: data.ns2 as string | undefined,
      ns2ip: data.ns2ip as string | undefined,
      ns3: data.ns3 as string | undefined,
      ns3ip: data.ns3ip as string | undefined,
      ns4: data.ns4 as string | undefined,
      ns4ip: data.ns4ip as string | undefined,
      ns5: data.ns5 as string | undefined,
      ns5ip: data.ns5ip as string | undefined,
      ns6: data.ns6 as string | undefined,
      ns6ip: data.ns6ip as string | undefined,
      ns7: data.ns7 as string | undefined,
      ns7ip: data.ns7ip as string | undefined,
      ns8: data.ns8 as string | undefined,
      ns8ip: data.ns8ip as string | undefined,
      error: data.error as string | undefined,
    };
  }

  /**
   * Смена NS-серверов для домена.
   *
   * @param params - Обязательны domainname, domainid, ns1, ns2.
   */
  async changeNameservers(params: ChangeNsParams): Promise<void> {
    await this.transport.authenticatedRequest<RawApiResponse>(
      'changens',
      params as unknown as Record<string, unknown>,
    );
  }

  /**
   * Продление домена на 1 год.
   *
   * @param params - Укажите domainname. domainid = "0" для продления по имени.
   */
  async renewDomain(params: DomRenewParams): Promise<void> {
    await this.transport.authenticatedRequest<RawApiResponse>(
      'dom_renew',
      {
        domainid: '0',
        ...params,
      } as Record<string, unknown>,
    );
  }

  /**
   * Получает код авторизации (authcode) для переноса домена.
   */
  async getAuthCode(params: DomGetAuthCodeParams): Promise<DomGetAuthCodeResult> {
    const data = await this.transport.authenticatedRequest<RawApiResponse>(
      'dom_getauthcode',
      params as Record<string, unknown>,
    );
    return { authcode: data.authcode as string };
  }

  /**
   * Включает или выключает WHOIS-privacy для домена.
   *
   * @param params - privacy: "1" для включения, "0" для выключения.
   */
  async togglePrivacy(params: DomTurnPrivacyParams): Promise<DomTurnPrivacyResult> {
    const data = await this.transport.authenticatedRequest<RawApiResponse>(
      'dom_turnprivacy',
      params as unknown as Record<string, unknown>,
    );
    return { privacy: data.privacy as string };
  }

  /**
   * Смена администратора (контактного лица) для домена.
   */
  async changeAdmin(params: DomChangeAdminParams): Promise<void> {
    await this.transport.authenticatedRequest<RawApiResponse>(
      'dom_changeadmin',
      params as unknown as Record<string, unknown>,
    );
  }

  /**
   * Подает заявку на перенос домена к регистратору FE.RU.
   *
   * @returns ID домена, созданного для переноса.
   */
  async transferDomain(params: DomTransferInParams): Promise<DomTransferInResult> {
    const data = await this.transport.authenticatedRequest<RawApiResponse>(
      'dom_transferin',
      params as unknown as Record<string, unknown>,
    );
    return { domainid: data.domainid as string };
  }

  /**
   * Проверяет доступность домена для регистрации.
   */
  async whois(params: WhoisParams): Promise<WhoisResult> {
    const data = await this.transport.authenticatedRequest<RawApiResponse>(
      'whois',
      params as unknown as Record<string, unknown>,
    );
    return { answer: data.answer as WhoisResult['answer'] };
  }

  /**
   * Возвращает баланс лицевого счета в рублях.
   */
  async getBalance(): Promise<GetBalanceResult> {
    const data = await this.transport.authenticatedRequest<RawApiResponse>('get_balance', {});
    return { balance: data.balance as string };
  }
}
