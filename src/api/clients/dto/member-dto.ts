import type { IMemberPosition, IMemberShift } from '@/api/clients/dto/base-dto';
import type {
  IDateChargeMap,
  IGetCustomChoiceMembersPayload,
} from '@/api/clients/dto/shifts-dto';

export interface IMemberPendingRequest {
  id: number;
  member_id: number;
  type: string;
  status: string;
  shift_id: number;
  outlet_id: number;
  member: IMember;
  shift: IMemberShift;
}

export interface IMember {
  id: number;
  first_name: string;
  last_name: string;
  status: string;
  middle_name: string;
  birth_date: string;
  email: string;
  phone: string;
  zip: string;
  rating: number;
  photo_url: string;
  status_reason: string;
  instant_payments: string;
  positions: IMemberPosition[];
}

export interface IRequestReviewPayload {
  request_id: number;
  approved: boolean;
}

export interface IGetMembersShiftPositionChargesPayload {
  shift_start_time: string;
  outlet_timezone: string;
  position_ids: number[];
  member_id: number;
  shift_type: string;
}

export interface IGetMembersShiftPositionChargesResponse {
  [key: string]: {
    hourly_charge: number;
    price_type: string;
  };
}

export interface IGetMembersSchedulePositionChargesPayload {
  schedule: IGetCustomChoiceMembersPayload;
  member_ids: number[];
  position_ids: number[];
  shift_type: string;
}

interface IChargeByDateMapDto {
  charge_by_date_map: IDateChargeMap;
}

export interface IPositionMembersChargeByDateMapDto {
  position_id: number;
  member_charge_by_date_map: Record<number, IChargeByDateMapDto>;
}
