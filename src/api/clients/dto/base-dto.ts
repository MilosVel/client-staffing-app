export interface IPosition {
  id: number;
  name: string;
}

export interface IMemberPosition {
  member_id: number;
  position_id: number;
  is_primary: boolean;
  position: IPosition;
  id: number;
}

export interface IMemberShift {
  id: number;
  staffing_position_id: number;
  member_id: number;
  position_id: number;
  outlet_id: number;
  status: string;
  type: string;
  break_type: string;
  start_time: string;
  end_time: string;
  timezone: string;
  address: IShiftAddress;
  time_updated: boolean;
  position_changed: boolean;
  type_changed: boolean;
  is_overnight: boolean;
  break_duration_in_minutes: number;
  break_after_work_period_in_minutes: number;
}

export interface IShiftAddress {
  state: string;
  city: string;
  zip: string;
  street: string;
  street_number: string;
  latitude: number;
  longitude: number;
  instructions: string[];
}
