import { throwFromResponse } from '../errors.js';
import { FeTransport } from '../transport.js';
import type { RawApiResponse, AuthResult, NewAccResult } from '../types.js';

/**
 * Модуль аутентификации и управления аккаунтами.
 */
export class AuthModule {
  constructor(private readonly transport: FeTransport) {}

  /**
   * Авторизует клиент и сохраняет sessid внутри транспорта.
   * Вызывается автоматически при первом запросе. Можно вызвать явно
   * для предварительной авторизации.
   *
   * @returns sessid из ответа API.
   */
  async login(): Promise<AuthResult> {
    const data = await this.transport.rawRequest<RawApiResponse>('auth', {
      username: this.transport.getUsername(),
      password: this.transport.getPassword(),
      hostname: this.transport.getHostname(),
    });

    if (String(data.result) !== '1') {
      throwFromResponse(data.result, data.error as string | undefined);
    }

    const sessid = data.sessid as string;
    this.transport.setSessid(sessid);
    return { sessid };
  }

  /**
   * Создает новый аккаунт (договор).
   *
   * @param username - Логин нового аккаунта
   * @param password - Пароль нового аккаунта
   * @param hostname - Hostname для нового аккаунта (например "fe.ru")
   * @returns sessid вновь созданного аккаунта
   */
  async createAccount(
    username: string,
    password: string,
    hostname: string,
  ): Promise<NewAccResult> {
    const data = await this.transport.rawRequest<RawApiResponse>('newacc', {
      username,
      password,
      hostname,
    });

    if (String(data.result) !== '1') {
      throwFromResponse(data.result, data.error as string | undefined);
    }

    return { sessid: data.sessid as string };
  }
}
