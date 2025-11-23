export interface ISigninPayload {
  email: string;
  password: string;
}

export interface ISelectOutletPayload {
  outlet_id: number;
}

export interface ISigninResponse {
  outlet: IOutlet | null;
  manager: IManager;
  permissions: IPermission[];
  access_token: string;
  refresh_token: string;
}

export interface IUpdateTokenResponse {
  access_token: string;
  refresh_token: string;
  permissions: IPermission[];
}

interface IUser {
  email: string;
  id: number | null;
}

export interface IManager {
  title: string;
  full_name: string;
  phone_number: string;
  status: number | null;
  id: number | null;
  user: IUser;
}

interface ICompany {
  name: string;
  id: number | null;
  logo_url: string;
}

export interface IRole {
  name: string;
  id: number | null;
}

export interface IOutlet {
  type: string | null;
  name: string;
  phone_number: string;
  email: string;
  contact_type: string | null;
  status: string | null;
  id: number | null;
  company: ICompany;
  role: IRole;
  street_number: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  timezone: string;
  week_start_day: string;
  geofence_radius_in_meters: number;
  unpaid_break_in_minutes: number;
  min_shift_length_in_minutes: number | null;
  max_shift_length_in_minutes: number | null;
  measured_break: boolean;
  default_min_shift_length: boolean;
  default_max_shift_length: boolean;
  break_type: string;
  break_duration_in_minutes: number | null;
  break_after_work_period_in_minutes: number | null;
}

export interface IPermission {
  group: string;
  permission: string;
  modes: string[];
}
