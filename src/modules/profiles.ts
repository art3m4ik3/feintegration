import { FeTransport } from '../transport.js';
import type {
  RawApiResponse,
  NewProfileParams,
  NewProfileResult,
  ChangeProfileParams,
  GetProfileParams,
  GetProfileResult,
} from '../types.js';

/**
 * Модуль работы с профилями регистрантов.
 */
export class ProfilesModule {
  constructor(private readonly transport: FeTransport) {}

  /**
   * Создает новый профиль для регистрации домена.
   *
   * @param params - Поля профиля. Смотрите NewProfileParams.
   * @returns ID созданного профиля.
   */
  async createProfile(params: NewProfileParams): Promise<NewProfileResult> {
    const data = await this.transport.authenticatedRequest<RawApiResponse>(
      'newprofile',
      params as Record<string, unknown>,
    );
    return { profileid: data.profileid as string };
  }

  /**
   * Обновляет существующий профиль.
   *
   * @param params - Поля для обновления (обязательно включите profileid).
   */
  async updateProfile(params: ChangeProfileParams): Promise<void> {
    await this.transport.authenticatedRequest<RawApiResponse>(
      'change_profile',
      params as unknown as Record<string, unknown>,
    );
  }

  /**
   * Получает данные профиля по его ID.
   *
   * @param params - Должен содержать profileid.
   */
  async getProfile(params: GetProfileParams): Promise<GetProfileResult> {
    const data = await this.transport.authenticatedRequest<RawApiResponse>(
      'get_profile',
      {
        ...params,
        codepage: params.codepage ?? '1', // всегда запрашиваем UTF-8
      } as Record<string, unknown>,
    );

    return data as unknown as GetProfileResult;
  }
}
