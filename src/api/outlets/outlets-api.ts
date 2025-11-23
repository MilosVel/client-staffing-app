import { BaseApi } from '@/api/base/base-api';
import type { IOutlet } from '@/api/company/dto/auth-dto';
import type {
  IContactType,
  IGetOutletListResponse,
  IOutletBusinessType,
  IOutletManager,
  IOutletStatus,
} from '@/api/outlets/dto/outlets-dto';
import type { GlobalFilters } from '@/types';
import { createQueryString } from '@/utils/qs';

class OutletsApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async getOutletList(queryParams: GlobalFilters) {
    const api = this.getAxiosInstance();

    const query = createQueryString(queryParams);

    const { data } = await api.get<IGetOutletListResponse>(
      `/outlet_list?${query}`,
    );

    return data;
  }

  public async getCurrentOutletDetails() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IOutlet>('/outlet/');

    return data;
  }

  public async getContactTypes() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IContactType[]>('/contact_types');

    return data;
  }

  public async getOutletBusinessTypes() {
    const api = this.getAxiosInstance();
    const { data } = await api.get<IOutletBusinessType[]>('outlet/types');
    return data;
  }

  public async getOutletStatus() {
    const api = this.getAxiosInstance();
    const { data } = await api.get<IOutletStatus[]>('/outlet/status');
    return data;
  }

  public async getOutletManagers(outletId: number) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IOutletManager[]>(
      `/outlet/${outletId}/managers`,
    );

    return data;
  }
}

export const outletsApi = new OutletsApi('/company');
