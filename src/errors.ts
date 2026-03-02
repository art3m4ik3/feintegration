/**
 * Базовый класс ошибок API fe.ru.
 *
 * @example
 * try {
 *   await client.registerDomain(params);
 * } catch (err) {
 *   if (err instanceof FeError) {
 *     console.error(err.code, err.apiMessage);
 *   }
 * }
 */
export class FeError extends Error {
  /** Числовой код результата из ответа API (строка) */
  readonly code: string;
  /** Сообщение об ошибке из ответа API */
  readonly apiMessage: string;

  constructor(code: string, apiMessage: string) {
    super(`[FeError ${code}] ${apiMessage}`);
    this.name = 'FeError';
    this.code = code;
    this.apiMessage = apiMessage;
    // Сохраняем цепочку прототипов для корректной работы instanceof
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Выбрасывается при result "2" - сессия невалидна или истекла.
 * Клиент обрабатывает это автоматически: переавторизуется и повторяет запрос.
 * Эта ошибка всплывает, только если повторная попытка тоже не удалась.
 */
export class FeSessionError extends FeError {
  constructor(apiMessage = 'wrong session') {
    super('2', apiMessage);
    this.name = 'FeSessionError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Выбрасывается при result "3" - неверный или неизвестный логин.
 */
export class FeAuthError extends FeError {
  constructor(apiMessage = 'wrong username') {
    super('3', apiMessage);
    this.name = 'FeAuthError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Выбрасывается при result "4" - неверный или недоступный профиль/домен.
 */
export class FeProfileError extends FeError {
  constructor(apiMessage = 'wrong profile') {
    super('4', apiMessage);
    this.name = 'FeProfileError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Выбрасывается при result "5" - недостаточно средств на балансе.
 */
export class FeInsufficientFundsError extends FeError {
  constructor(apiMessage = 'no money') {
    super('5', apiMessage);
    this.name = 'FeInsufficientFundsError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Выбрасывается при result "6" - домен недоступен для регистрации/переноса.
 */
export class FeDomainUnavailableError extends FeError {
  constructor(apiMessage = 'domain not available') {
    super('6', apiMessage);
    this.name = 'FeDomainUnavailableError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Выбрасывается при result "7" - ошибка в данных профиля.
 * Возникает при регистрации домена или переносе, если профиль заполнен некорректно.
 */
export class FeProfileDataError extends FeError {
  constructor(apiMessage = 'ошибка в профиле') {
    super('7', apiMessage);
    this.name = 'FeProfileDataError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Выбрасывается при сетевой ошибке (до обработки ответа API).
 */
export class FeNetworkError extends Error {
  readonly cause: unknown;

  constructor(message: string, cause: unknown) {
    super(message);
    this.name = 'FeNetworkError';
    this.cause = cause;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// Внутренний хелпер: маппинг кода результата на нужный класс ошибки

/**
 * Преобразует код результата API в соответствующий подкласс FeError
 * и выбрасывает его.
 *
 * @internal
 */
export function throwFromResponse(code: string | number, apiMessage?: string): never {
  const c = String(code);
  const msg = apiMessage ?? 'unknown error';

  switch (c) {
    case '2':
      throw new FeSessionError(msg);
    case '3':
      throw new FeAuthError(msg);
    case '4':
      throw new FeProfileError(msg);
    case '5':
      throw new FeInsufficientFundsError(msg);
    case '6':
      throw new FeDomainUnavailableError(msg);
    case '7':
      throw new FeProfileDataError(msg);
    default:
      throw new FeError(c, msg);
  }
}
