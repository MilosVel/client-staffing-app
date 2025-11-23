export interface IMemberOnShift {
  id: number;
  first_name: string;
  middle_name: string | null;
  last_name: string;
  phone: string;
  email: string;
  photo_url: string;
  position_id: number;
  status: string;
  hourly_charge: number;
  start_time: string;
  timezone: string;
  clock_in_time: string | null;
  clock_out_time: string | null;
  is_overnight: null | boolean;
  type: string;
  break_type: string;
  break_duration_in_minutes: number;
  break_after_work_period_in_minutes: number;
  total_break_in_minutes: number | null;
  shift_id: number;
  position: {
    id: number;
    name: string;
  };
}

export interface IDailyShiftTimelineResponse {
  members: IMemberOnShift[];
  page: number;
  page_size: number;
  total_pages: number;
}

export interface IShift {
  id: number;
  position_id: number;
  status: string;
  type: string;
  hourly_charge: number;
  start_time: string;
  timezone: string;
  date: string;
  weekday: number;
  scheduled_hours: number;
  actual_hours: number | null;
  total_pay: number | null;
  clock_in_time: string | null;
  clock_out_time: string | null;
  is_overnight: null | boolean;
  break_type: string;
  break_duration_in_minutes: number;
  break_after_work_period_in_minutes: number;
  total_break_in_minutes: number | null;
  position: {
    id: number;
    name: string;
  };
}

export interface IWeeklyReportMemberOverview {
  id: number;
  first_name: string;
  middle_name: string;
  last_name: string;
  phone: string;
  email: string;
  scheduled_hours: number;
  total_hours: number;
  total_pay: number;
  photo_url: string;
  status: string;
  shifts: IShift[];
}

export interface IWeeklyReportOverviewResponse {
  members: IWeeklyReportMemberOverview[];
  page: number;
  page_size: number;
  total_pages: number;
}

export interface IShiftStatus {
  name: string;
  value: number;
}
