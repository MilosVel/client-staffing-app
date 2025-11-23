import { BaseApi } from '@/api/base/base-api';
import type { IPosition } from '@/api/clients/dto/base-dto';
import type { IOutletPosition } from '@/api/clients/dto/positions-dto';

class PositionsApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async getPositions() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IPosition[]>('/position/');

    return data;
  }
  public async getOutletsPositions() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IOutletPosition[]>('/outlet/positions/');

    return data;
  }
}

export const positionsApi = new PositionsApi('/clients');
