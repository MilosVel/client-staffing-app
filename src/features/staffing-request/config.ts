import { CalendarCheck2, CalendarDays } from 'lucide-react';

import type {
  Location,
  Schedule,
  StaffingPosition,
  TemplateCreateSchema,
} from '@/features/staffing-request/schema';
import { SHIFT_TYPE } from '@/shared/constants';
import { STAFFING_REQUEST_ACTIVE_STEP } from '@/store/';

export const staffingRequestNavigationLinks = [
  { name: STAFFING_REQUEST_ACTIVE_STEP.STAFFING_REQUEST, icon: CalendarDays },
  { name: STAFFING_REQUEST_ACTIVE_STEP.CONFIRMATION, icon: CalendarCheck2 },
];

export const MIAMI_BOUNDS = { lat: 25.761681, lng: -80.191788 };

export const addressPartsMap: { [key: string]: string } = {
  route: 'Street',
  street_number: 'Street Number',
  postal_code: 'Zip Code',
};

export const DEFAULT_POSITION: StaffingPosition = {
  position_id: '',
  position_name: '',
  open_shift_staff_number: '',
  hourly_charge: '22',
  selected_staff_details: [],
  apparel_footwear_id: '',
  apparel_name: '',
  apparel_upper_id: '',
  apparel_lower_id: '',
  apparel_style_id: '',
  apparel_description: '',
  instructions: '',
  requisites: '',
  openShiftProcessedChargeData: undefined,
};

export const DEFAULT_SCHEDULE: Schedule = {
  name: '',
  start_date: undefined,
  end_date: undefined,
  repeat_end_date: undefined,
  dates: [] as Date[],
  start_time: '',
  end_time: '',
  is_repeating: false,
  repeat_days: [] as number[],
  staffing_positions: [],
};

export const DEFAULT_LOCATION: Location = {
  location_instructions: '',
  street: '',
  shift_location_type: '',
  parking_type: '',
  timezone: '',
};

export const DEFAULT_TEMPLATE: TemplateCreateSchema = {
  save_template: true,
  template_name: '',
};

export const STAFFING_POSITION_STEPS = {
  STAFF_AND_POSITIONS: 1,
  APPAREL_SELECTION: 2,
  INSTRUCTIONS: 3,
};

export const SINGLE_SHIFT_STAFFING_REQUEST_DEFAULT_DATA = {
  on_site_contacts: [] as string[],
  location: DEFAULT_LOCATION,
  shift_type: SHIFT_TYPE.REGULAR,
  break_type: '',
  break_duration_in_minutes: null,
  break_after_work_period_in_minutes: null,
  location_details: null as google.maps.places.Place | null,
  initial_address: '',
  schedules: [DEFAULT_SCHEDULE],
  selected_template_id: '',
  ...DEFAULT_TEMPLATE,
};
