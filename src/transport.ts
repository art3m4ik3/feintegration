import { FeNetworkError } from './errors.js';
import type { RawApiResponse } from './types.js';
import { throwFromResponse } from './errors.js';

/**
 * Низкоуровневый транспортный слой для работы с API fe.ru.
 * Отвечает за HTTP-запросы, хранение сессии и авто-реавторизацию.
 *
 * @internal
 */
export class FeTransport {
  private readonly baseUrl: string;
  private readonly username: string;
  private readonly password: string;
  private readonly hostname: string;
  private sessid: string | null = null;

  constructor(
    baseUrl: string,
    username: string,
    password: string,
    hostname: string,
  ) {
    this.baseUrl = baseUrl;
    this.username = username;
    this.password = password;
    this.hostname = hostname;
  }

  /** Текущий sessid. null, если не авторизован. */
  getSessid(): string | null {
    return this.sessid;
  }

  /** Установить sessid вручную (используется после авторизации). */
  setSessid(sessid: string): void {
    this.sessid = sessid;
  }

  /** Сбросить сессию. Следующий запрос вызовет повторную авторизацию. */
  clearSessid(): void {
    this.sessid = null;
  }

  /** Возвращает логин текущего аккаунта. */
  getUsername(): string {
    return this.username;
  }

  /** Возвращает пароль текущего аккаунта. */
  getPassword(): string {
    return this.password;
  }

  /** Возвращает hostname текущего аккаунта. */
  getHostname(): string {
    return this.hostname;
  }

  /**
   * Низкоуровневый POST к API. НЕ добавляет sessid автоматически.
   * Бросает FeNetworkError при сетевых ошибках.
   */
  async rawRequest<T = RawApiResponse>(
    func: string,
    params: Record<string, unknown>,
  ): Promise<T> {
    const body = JSON.stringify({ func, params });

    let response: Response;
    try {
      response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body,
      });
    } catch (cause) {
      throw new FeNetworkError(
        `Сетевая ошибка при вызове "${func}": ${cause instanceof Error ? cause.message : String(cause)}`,
        cause,
      );
    }

    let json: RawApiResponse;
    try {
      json = (await response.json()) as RawApiResponse;
    } catch (cause) {
      throw new FeNetworkError(
        `Не удалось разобрать JSON-ответ для "${func}"`,
        cause,
      );
    }

    return json as unknown as T;
  }

  /**
   * Авторизованный запрос к API.
   * - Если sessid не установлен, сначала вызывает авторизацию.
   * - При result "2" (сессия истекла) переавторизуется и повторяет запрос один раз.
   * - Результаты, отличные от "1", преобразуются в соответствующий FeError.
   */
  async authenticatedRequest<T extends RawApiResponse>(
    func: string,
    params: Record<string, unknown>,
    retried = false,
  ): Promise<T> {
    if (this.sessid === null) {
      await this.performLogin();
    }

    const data = await this.rawRequest<T>(func, {
      username: this.username,
      sessid: this.sessid,
      ...params,
    });

    // Некоторые методы (например getdomains) возвращают пустой массив вместо объекта
    if (Array.isArray(data)) {
      return data;
    }

    const result = String(data.result);

    // Сессия истекла - переавторизуемся один раз и повторяем
    if (result === '2' && !retried) {
      this.sessid = null;
      await this.performLogin();
      return this.authenticatedRequest<T>(func, params, true);
    }

    if (result !== '1') {
      throwFromResponse(result, data.error as string | undefined);
    }

    return data;
  }

  /** Внутренний метод авторизации. */
  private async performLogin(): Promise<void> {
    const data = await this.rawRequest<RawApiResponse>('auth', {
      username: this.username,
      password: this.password,
      hostname: this.hostname,
    });

    if (String(data.result) !== '1') {
      throwFromResponse(data.result, data.error as string | undefined);
    }

    this.sessid = data.sessid as string;
  }
}
