import { BaseApi } from '@/api/base/base-api';
import type {
  IGetMembersSchedulePositionChargesPayload,
  IGetMembersShiftPositionChargesPayload,
  IGetMembersShiftPositionChargesResponse,
  IPositionMembersChargeByDateMapDto,
} from '@/api/clients/dto/member-dto';

class MembersApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async getMembersShiftPositionCharges(
    payload: IGetMembersShiftPositionChargesPayload,
  ) {
    const api = this.getAxiosInstance();

    const { data } = await api.post<IGetMembersShiftPositionChargesResponse>(
      '/members_shift_position_charges',
      payload,
    );

    return data;
  }

  public async getMembersSchedulePositionCharges(
    payload: IGetMembersSchedulePositionChargesPayload,
  ) {
    const api = this.getAxiosInstance();
    const { data } = await api.post<IPositionMembersChargeByDateMapDto[]>(
      '/position_members_charge_by_date/',
      payload,
    );

    return data;
  }
}

export const membersApi = new MembersApi('/clients/members');
