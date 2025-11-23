import { BaseApi } from '@/api/base/base-api';
import type {
  IMemberPendingRequest,
  IRequestReviewPayload,
} from '@/api/clients/dto/member-dto';

class MemberApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async getPendingRequests(requestType: string) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IMemberPendingRequest[]>(
      `/pending_requests/?request_type=${requestType}`,
    );

    return data;
  }

  public async requestReview(payload: IRequestReviewPayload) {
    const api = this.getAxiosInstance();

    const { data } = await api.post<IMemberPendingRequest>(
      '/request_review/',
      payload,
    );

    return data;
  }
}

export const memberApi = new MemberApi('/clients/member');
