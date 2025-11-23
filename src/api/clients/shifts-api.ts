import { BaseApi } from '@/api/base/base-api';
import type {
  IApparel,
  IApparelStyles,
  IApplyBreakPayload,
  ICancelAssignedShiftsPayload,
  ICancelShiftPayload,
  ICreateStaffingRequestPayload,
  IDeleteDraftShiftPayload,
  IDeleteOpenShiftPayload,
  IGetCustomChoiceMember,
  IGetCustomChoiceMembersPayload,
  IGetMemberSchedulesResponse,
  IGetShiftSettingsResponse,
  IGetStaffingChoicesResponse,
  IGetWeeklyOpenShiftResponse,
  IMemberLocationTrack,
  IMemberStaffingRequestTemplate,
  IOpenShiftChargesResponse,
  IPublishDraftShiftResponse,
  IUpdateShiftPositionPayload,
  IUpdateShiftTimePayload,
  IWeeklyOpenShift,
} from '@/api/clients/dto/shifts-dto';
import type {
  IDailyShiftTimelineResponse,
  IShiftStatus,
  IWeeklyReportOverviewResponse,
} from '@/api/clients/dto/timesheet-dto';
import type { GlobalFilters } from '@/types';
import { createQueryString } from '@/utils/qs';

class ShiftsApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async getStaffingChoices(outletId: number) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IGetStaffingChoicesResponse>(
      `/staffing_choices/${outletId}`,
    );

    return data;
  }

  public async getApparels() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IApparel[]>('/apparels/');

    return data;
  }

  public async getApparelStyles() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IApparelStyles[]>('/apparel_styles/');

    return data;
  }

  public async createStaffingRequest(payload: ICreateStaffingRequestPayload) {
    const api = this.getAxiosInstance();

    const { data } = await api.post<{ id: number }>(
      '/staffing_request/',
      payload,
    );

    return data;
  }

  public async getCustomChoiceMembers({
    payload,
    positionId,
    shiftType,
  }: {
    payload: IGetCustomChoiceMembersPayload;
    positionId: number;
    shiftType: string;
  }) {
    const api = this.getAxiosInstance();

    const { data } = await api.post<IGetCustomChoiceMember[]>(
      `/members/custom_choice/?position_id=${positionId}&shift_type=${shiftType}`,
      payload,
    );

    return data;
  }

  public async getWeeklyOpenShifts(queryParams: GlobalFilters) {
    const api = this.getAxiosInstance();

    const query = createQueryString({
      start_time: queryParams.start_time,
    });

    const { data } = await api.get<IGetWeeklyOpenShiftResponse>(
      `/weekly-open-shifts?${query}`,
    );

    return data;
  }

  public async getWeeklyOpenShift(queryParams: GlobalFilters) {
    const api = this.getAxiosInstance();

    const query = createQueryString({
      start_time: queryParams.start_time,
    });

    const { data } = await api.get<IWeeklyOpenShift>(
      `/daily-open-shifts?${query}`,
    );

    return data;
  }

  public async getDailyShiftTimeline(queryParams: GlobalFilters) {
    const api = this.getAxiosInstance();

    const { sort, ...restParams } = queryParams;

    const query = createQueryString(restParams);

    const { data } = await api.get<IDailyShiftTimelineResponse>(
      `/daily-timeline-report?${query}&${sort}`,
    );

    return data;
  }

  public async getWeeklyReportOverview(queryParams: GlobalFilters) {
    const api = this.getAxiosInstance();
    const { sort, ...restParams } = queryParams;

    const query = createQueryString(restParams);

    const { data } = await api.get<IWeeklyReportOverviewResponse>(
      `/weekly-report?${query}&${sort}`,
    );
    return data;
  }

  public async getShiftSettings() {
    const api = this.getAxiosInstance();
    const { data } =
      await api.get<IGetShiftSettingsResponse>(`/shifts/settings/`);
    return data;
  }

  public async getShiftsStatuses() {
    const api = this.getAxiosInstance();
    const { data } = await api.get<IShiftStatus[]>(`/shift_status`);
    return data;
  }

  public async publishDraftShift({ shiftIds }: { shiftIds: number[] }) {
    const api = this.getAxiosInstance();

    const { data } = await api.put<IPublishDraftShiftResponse[]>(
      `/publish-shifts/`,
      shiftIds,
    );

    return data;
  }

  public async deleteDraftShift({
    shifts,
  }: {
    shifts: IDeleteDraftShiftPayload[];
  }) {
    const api = this.getAxiosInstance();

    await api.put(`/delete-shifts/`, shifts);
  }

  public async deleteOpenShifts({
    payload,
  }: {
    payload: IDeleteOpenShiftPayload;
  }) {
    const api = this.getAxiosInstance();

    await api.put(`/delete-open-shifts/`, payload);
  }

  public async cancelShift({ shifts }: { shifts: ICancelShiftPayload[] }) {
    const api = this.getAxiosInstance();

    await api.put(`/cancel-shifts/`, shifts);
  }

  public async cancelAssignedShifts({
    shifts,
  }: {
    shifts: ICancelAssignedShiftsPayload;
  }) {
    const api = this.getAxiosInstance();

    await api.put(`/cancel-assigned-shifts/`, shifts);
  }

  public async getMembersSchedule(queryParams: GlobalFilters) {
    const api = this.getAxiosInstance();

    const query = createQueryString(queryParams);

    const { data } = await api.get<IGetMemberSchedulesResponse>(
      `/members/weekly_schedule?${query}`,
    );

    return data;
  }

  public async getMemberStaffingRequestTemplates(queryParams: GlobalFilters) {
    const api = this.getAxiosInstance();

    const query = createQueryString(queryParams);

    const { data } = await api.get<IMemberStaffingRequestTemplate[]>(
      `/members/templates?${query}`,
    );
    return data;
  }

  public async updateShiftTime(payload: IUpdateShiftTimePayload[]) {
    const api = this.getAxiosInstance();

    const { data } = await api.put<Promise<{ id: number }[]>>(
      '/update-shift-time/',
      payload,
    );

    return data;
  }
  public async updateShiftPosition(payload: IUpdateShiftPositionPayload) {
    const api = this.getAxiosInstance();

    const { data } = await api.put<Promise<IPublishDraftShiftResponse>>(
      '/update_shift_position/',
      payload,
    );

    return data;
  }

  public async applyBreak(payload: IApplyBreakPayload) {
    const api = this.getAxiosInstance();
    const { data } = await api.post<Promise<IApplyBreakPayload>>(
      '/set_break_manually/',
      payload,
    );
    return data;
  }

  public async getMemberOnShiftLocationTrack({
    member_id,
    shift_id,
  }: {
    member_id: number;
    shift_id: number;
  }) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IMemberLocationTrack>(
      `/members/${member_id}/shifts/${shift_id}/location_track/`,
    );

    return data;
  }

  public async getOpenShiftCharges({
    positionId,
    shiftType,
    payload,
  }: {
    positionId: number;
    shiftType: string;
    payload: IGetCustomChoiceMembersPayload;
  }) {
    const api = this.getAxiosInstance();
    const { data } = await api.post<IOpenShiftChargesResponse>(
      `/outlet/open_shift_charges/?position_id=${positionId}&shift_type=${shiftType}`,
      payload,
    );

    return data;
  }
}

export const shiftsApi = new ShiftsApi('/clients');
