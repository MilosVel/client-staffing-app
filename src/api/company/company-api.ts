import { BaseApi } from '@/api/base/base-api';
import type {
  ISelectOutletPayload,
  ISigninPayload,
  ISigninResponse,
} from '@/api/company/dto/auth-dto';
import type { ICurrentClient } from '@/api/company/dto/company-dto';

class CompanyApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async signin({ email, password }: ISigninPayload) {
    const api = this.getAxiosInstance({ useInterceptors: false });

    const { data } = await api.post<ISigninResponse>('/login', {
      email,
      password,
    });

    return data;
  }

  public async selectOutlet({ outlet_id }: ISelectOutletPayload) {
    const api = this.getAxiosInstance();

    const { data } = await api.post<ISigninResponse>('/select_outlet', {
      outlet_id,
    });

    return data;
  }

  public async getCurrentClient() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<ICurrentClient>('/me');

    return data;
  }
}

export const companyApi = new CompanyApi('/company');
