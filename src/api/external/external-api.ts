import { BaseApi } from '@/api/base/base-api';
import type {
  IGetTimezoneFromCoordinatesPayload,
  IValidateAddressPayload,
  IValidateAddressResponse,
} from '@/api/external/dto/external-dto';

class ExternalApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }
  public async validateAddress(address: IValidateAddressPayload) {
    const api = this.getAxiosInstance();
    const { data } = await api.post<IValidateAddressResponse>(
      `/validate-address`,
      address,
    );
    return data;
  }
  public async getTimezoneFromCoordinates({
    latitude,
    longitude,
  }: IGetTimezoneFromCoordinatesPayload) {
    const api = this.getAxiosInstance();
    const { data } = await api.get<string>(
      `/timezone?latitude=${latitude}&longitude=${longitude}`,
    );
    return data;
  }
}
export const externalApi = new ExternalApi('/clients');
