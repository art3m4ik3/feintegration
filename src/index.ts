// Основной клиент
export { FeClient } from './client.js';

// Классы ошибок
export {
  FeError,
  FeSessionError,
  FeAuthError,
  FeProfileError,
  FeInsufficientFundsError,
  FeDomainUnavailableError,
  FeProfileDataError,
  FeNetworkError,
} from './errors.js';

// Модули (для продвинутого использования)
export { AuthModule } from './modules/auth.js';
export { ZonesModule } from './modules/zones.js';
export { ProfilesModule } from './modules/profiles.js';
export { DomainsModule } from './modules/domains.js';
export { FeTransport } from './transport.js';

// Все публичные типы и перечисления
export type {
  FeClientConfig,
  Zone,
  Domain,
  NsRecord,
  ProfileData,
  // типы параметров
  ChangeNsParams,
  ChangeProfileParams,
  DomChangeAdminParams,
  DomGetAuthCodeParams,
  DomRegParams,
  DomRenewParams,
  DomTransferInParams,
  DomTurnPrivacyParams,
  GetDomainInfoParams,
  GetProfileParams,
  NewProfileParams,
  WhoisParams,
  // типы ответов
  AuthResult,
  DomGetAuthCodeResult,
  DomRegResult,
  DomTransferInResult,
  DomTurnPrivacyResult,
  GetBalanceResult,
  GetDomainInfoResult,
  GetDomainsResult,
  GetProfileResult,
  GetZonesResult,
  NewAccResult,
  NewProfileResult,
  WhoisResult,
  WhoisAnswer,
} from './types.js';

export { DomainStatus } from './types.js';
