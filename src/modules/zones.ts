import { throwFromResponse } from '../errors.js';
import { FeTransport } from '../transport.js';
import type { RawApiResponse, GetZonesResult } from '../types.js';

/**
 * Модуль работы с доменными зонами.
 */
export class ZonesModule {
  constructor(private readonly transport: FeTransport) {}

  /**
   * Возвращает список доступных зон для регистрации с ценами.
   *
   * Особенность alpha API: сервер возвращает result: 0 (число) при успехе,
   * а не "1" как в остальных методах. Библиотека обрабатывает это прозрачно.
   */
  async getZones(): Promise<GetZonesResult> {
    const data = await this.transport.authenticatedRequest<RawApiResponse>('getzones', {});

    // Баг alpha API: успех = result 0 (число), а не "1"
    const result = String(data.result);
    if (result !== '1' && result !== '0') {
      throwFromResponse(data.result, data.error as string | undefined);
    }

    return { zones: data.zones as GetZonesResult['zones'] };
  }
}
