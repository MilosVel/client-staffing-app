import { SHIFT_TYPE } from '@/shared/constants';
import { createNumberRange, createSelectOption } from '@/utils/common';

export const DEFAULT_OPEN_SHIFT_POSITION = {
  position_id: '',
  position_name: '',
  hourly_charge: '22',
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

const DEFAULT_OPEN_SHIFT_SCHEDULE = {
  start_time: '',
  end_time: '',
  staffing_positions: [],
};

const DEFAULT_OPEN_SHIFT_LOCATION = {
  timezone: '',
  street: '',
  parking_type: '',
  shift_location_type: '',
  location_instructions: '',
};

export const OPEN_SHIFT_REQUEST_DEFAULT_DATA = {
  on_site_contacts: [] as string[],
  location: DEFAULT_OPEN_SHIFT_LOCATION,
  shift_type: SHIFT_TYPE.REGULAR,
  number_of_open_shifts: '',
  location_details: null as google.maps.places.Place | null,
  initial_address: '',
  schedules: [DEFAULT_OPEN_SHIFT_SCHEDULE],
};

export const OPEN_SHIFT_POSITION_STEPS = {
  STAFF_AND_POSITIONS: 1,
  APPAREL_SELECTION: 2,
  INSTRUCTIONS: 3,
};

export type OpenShiftStep = 'EVENT_SITE' | 'SCHEDULE' | 'CONFIRMATION';

export const OPEN_SHIFT_STEPS: Record<OpenShiftStep, number> = {
  EVENT_SITE: 1,
  SCHEDULE: 2,
  CONFIRMATION: 3,
};

export const NUMBER_OF_OPEN_SHIFTS_PER_REQUEST = 10;

export const NUMBER_OF_OPEN_SHIFTS_PER_REQUEST_OPTIONS = createSelectOption(
  createNumberRange(1, NUMBER_OF_OPEN_SHIFTS_PER_REQUEST),
  (number) => ({ label: String(number), value: String(number) }),
);
