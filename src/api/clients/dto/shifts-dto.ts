import type { IPosition } from '@/api/clients/dto/base-dto';

export interface IStaffingChoiceItem {
  state: string;
  city: string;
  zip: string;
  street: string;
  street_number: string;
  latitude: number;
  longitude: number;
  instructions: string[];
}

export interface IGetStaffingChoicesResponse {
  outlet_id: number;
  addresses: IStaffingChoiceItem[];
}

export interface IApparel {
  id: number;
  name: string;
  type: string;
}

export interface IApparelStyles {
  id: number;
  name: string;
  footwear: IApparel;
  upper: IApparel;
  lower: IApparel;
}

export interface IStaffingPosition {
  position_id: number;
  open_shift: boolean;
  open_shift_staff_number: number;
  hourly_charge: number | null;
  apparel_footwear_id: number | null;
  apparel_upper_id: number | null;
  apparel_lower_id: number | null;
  apparel_style_id: number | null;
  apparel_description: string | null;
  apparel_from_description: boolean;
  instructions: string;
  requisites: string;
  member_ids: number[];
}

export interface IStaffingSchedule {
  start_time: string;
  end_time: string;
  dates: string[] | null;
  repeat_days: number[] | null;
  repeat_start_date: string | null;
  repeat_end_date: string | null;
  name: string;
  staffing_positions: IStaffingPosition[];
}

export interface ICreateStaffingRequestPayload {
  outlet_id: number;
  type: string;
  status: string;
  country: string;
  state: string;
  city: string;
  zip: string;
  street: string;
  street_number: string;
  latitude: number;
  longitude: number;
  parking_type: string;
  shift_type: string;
  break_type: string;
  break_duration_in_minutes?: number | null;
  break_after_work_period_in_minutes?: number | null;
  location_type: string;
  location_instructions: string;
  primary_contact_id: number;
  secondary_contact_id: number | null;
  save_template: boolean;
  name: string | null;
  timezone: string;
  staffing_schedules: IStaffingSchedule[];
}

export interface IGetCustomChoiceMembersPayload {
  timezone: string;
  start_time: string;
  end_time: string;
  dates: string[] | null;
  repeat_days: number[] | null;
  repeat_start_date: string | null;
  repeat_end_date: string | null;
}

export interface IChargeDetail {
  hourly_charge: number;
  price_type: string;
}

export interface IDateChargeMap {
  [key: string]: IChargeDetail;
}

export interface IOpenShiftChargesResponse {
  outlet_id: number;
  position_id: number;
  date_charge_map: {
    charge_by_date_map: IDateChargeMap;
  };
}

export interface IGetCustomChoiceMember {
  id: number;
  first_name: string;
  last_name: string;
  middle_name: string;
  positions: {
    member_id: number;
    position_id: number;
  }[];
  charge_by_date?: { charge_by_date_map: IDateChargeMap };
}

export interface IMember {
  id: number;
  first_name: string;
  middle_name: string;
  last_name: string;
  photo_url: string;
  positions: IWeeklyPosition[];
  shifts: IShift[];
}

export interface IWeeklyPosition {
  member_id: number;
  position_id: number;
  is_primary: boolean;
  position: IPosition;
  id: number;
}

export interface IShiftAddress {
  state: string;
  city: string;
  zip: string;
  street: string;
  street_number: string;
  latitude: number;
  longitude: number;
}

export interface IShiftPosition {
  position_id: number;
  position_name: string;
  apparel_style_id: number | null;
  apparel_style_name: string | null;
  apparel_footwear_id: number | null;
  apparel_footwear_name: string | null;
  apparel_upper_id: number | null;
  apparel_upper_name: string | null;
  apparel_lower_id: number | null;
  apparel_lower_name: string | null;
  apparel_description: string | null;
  apparel_from_description: boolean;
  instructions: string;
  requisites: string;
}

export interface IShiftLocation {
  location_type: string;
  location_instructions: string;
  parking_type: string;
}

export interface IShift {
  id: number;
  status: string;
  type: string;
  shift_hours: {
    start_time: string;
    end_time: string;
    timezone: string;
    is_overnight: boolean;
  };
  is_overnight: boolean;
  break_type: string;
  break_duration_in_minutes: number;
  break_after_work_period_in_minutes: number;
  address: IShiftAddress;
  location: IShiftLocation;
  primary_contact: {
    id: number;
    full_name: string;
    phone_number: string;
    photo_url: string;
  };
  secondary_contact: {
    id: number;
    full_name: string;
    phone_number: string;
    photo_url: string;
  };
  member: {
    id: number;
    first_name: string;
    last_name: string;
    photo_url: string;
    phone: string;
  };
  position: IShiftPosition;
  rate: {
    hourly_charge: number;
    price_type: string;
  };
  outlet: {
    id: number;
    name: string;
    company_logo_url: string;
  };
  clock_in_time: string;
  soft_clock_in_time: string;
  clock_out_time: string;
  soft_clock_out_time: string;
  total_break_in_minutes: number | null;
  breaks: Array<{
    start: string;
    end: string;
  }>;
  geofence_radius_in_meters: number | null;
  instant_payment: boolean;
  pending_requests: number;
  price_type: string | null;
  no_rate: boolean;
  no_charge: boolean;
  no_minimum_roundup_rate: boolean;
  no_minimum_roundup_charge: boolean;
}

export interface IGetWeeklyOpenShiftResponse {
  dates: IWeeklyOpenShift[];
}

export interface IWeeklyOpenShift {
  date: string;
  weekday: number;
  number_of_shifts: number;
  shifts: IShift[];
}

export interface IPublishDraftShiftResponse {
  id: number;
  staffing_position_id: number;
  member_id: number;
  position_id: number;
  outlet_id: number;
  status: string;
  start_time: string;
  end_time: string;
  timezone: string;
  address: {
    state: string;
    city: string;
    zip: string;
    street: string;
    street_number: string;
    latitude: number;
    longitude: number;
    instructions: string[];
  }[];
}

export interface IDeleteDraftShiftPayload {
  shift_id: number;
  comment: string;
}
export interface IDeleteOpenShiftPayload {
  shift_ids: number[];
  comment: string;
}

export interface ICancelShiftPayload {
  shift_id: number;
  comment: string;
}

export interface ICancelAssignedShiftsPayload {
  shift_ids: number[];
  comment: string;
}

export interface IMemberShift {
  id: number;
  status: string;
  location: IShiftLocation;
  address: IShiftAddress;
  position: IShiftPosition;
  type: string;
  outlet: {
    id: number;
    name: string;
    company_id: number;
    company_name: string;
    company_logo_url: string | null;
  };
  break_type: string;
  break_duration_in_minutes: null | number;
  break_after_work_period_in_minutes: null | number;
  hourly_charge: null | number;
  time_updated: boolean;
  position_changed: boolean;
  is_overnight: boolean;
}

export interface IMemberDetails {
  id: number;
  first_name: string;
  last_name: string;
  status: string;
  middle_name: string | null;
  birth_date: string;
  email: string;
  phone: string;
  zip: string;
  country: string;
  timezone: string;
  rating: number;
  photo_url: string;
  instant_payments: string;
  positions: IWeeklyPosition[] | null;
}

export interface IMemberScheduleEntry {
  id: number;
  member_id: number;
  date: string;
  start_time: string;
  end_time: string;
  occupation_type: string;
  shift_id: number;
  shift: IMemberShift;
  another_client: boolean;
  is_overnight: boolean | null;
}

export interface IMemberScheduleItem {
  member_id: number;
  member: IMemberDetails;
  schedules: IMemberScheduleEntry[];
}

export interface IGetMemberSchedulesResponse {
  member_calendar_list: IMemberScheduleItem[];
  page: number;
  page_size: number;
  total_pages: number;
}

export interface ITemplateStaffingSchedule {
  id: number;
  staffing_request_id: number;
  start_time: string;
  end_time: string;
  is_overnight: null | boolean;
  name: string;
  staffing_positions: IStaffingPosition[];
}

export interface IMemberStaffingRequestTemplate {
  outlet_id: number;
  type: string;
  status: string;
  state: string;
  city: string;
  zip: string;
  street: string;
  street_number: string;
  latitude: number;
  longitude: number;
  timezone: string;
  parking_type: string;
  location_type: string;
  location_instructions: string;
  primary_contact_id: number;
  secondary_contact_id: number;
  save_template: boolean;
  name: string;
  id: number;
  shift_type: string;
  break_type: string;
  break_duration_in_minutes: number | null;
  break_after_work_period_in_minutes: number | null;
  staffing_schedules: ITemplateStaffingSchedule[];
}

export interface IUpdateShiftTimePayload {
  shift_id: number;
  start_time: string;
  end_time: string;
  comment: string;
}
export interface IUpdateShiftPositionPayload {
  shift_id: number;
  position_id: number;
  comment: string;
}
export interface IApplyBreakPayload {
  shift_id: number;
  apply_break: boolean;
  reason: string;
}
export interface IGetShiftSettingsResponse {
  min_shift_length_in_minutes: number;
  max_shift_length_in_minutes: number;
  minimum_withdrawal_time_in_minutes: number;
  early_clock_in_enabled_in_minutes: number;
  auto_clock_out_after_shift_in_minutes: number;
  clock_out_enabled_outside_geofence_in_meters: number;
  position_tracking_freq_on_shift_in_minutes: number;
  geofence: boolean;
}
export interface IMemberLocationTrack {
  shift_location_longitude: number;
  shift_location_latitude: number;
  shift_geofence_radius: number;
  locations: { longitude: number; latitude: number }[];
}
