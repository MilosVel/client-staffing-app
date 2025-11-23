import type { Schedule } from '@/features/staffing-request/schema';
import { SHIFT_TYPE } from '@/shared/constants';

type EventSite = {
  parking_type: string | undefined;
  shift_location_type: string | undefined;
  location_instructions: string;
  on_site_contacts: string[];
  selected_location: google.maps.places.Place | null;
  timezone: string;
};

type StaffingRequestStoreData = {
  staffingRequestData: {
    step: {
      active: StaffingRequestActiveStep;
      completed: StaffingRequestActiveStep[];
    };
    shift_type: string;
    event_site: EventSite;
    schedule: Schedule[];
  };
};

export const STAFFING_REQUEST_ACTIVE_STEP = {
  STAFFING_REQUEST: 'staffing-request',
  CONFIRMATION: 'confirmation',
} as const;

export type StaffingRequestActiveStep =
  (typeof STAFFING_REQUEST_ACTIVE_STEP)[keyof typeof STAFFING_REQUEST_ACTIVE_STEP];

type ShiftStoreActions = {
  actions: {
    handleAddStaffingRequestLocation: (data: Partial<EventSite>) => void;
    handleAddOnsiteContacts: (
      data: Pick<EventSite, 'on_site_contacts'>,
    ) => void;
    handleAddShiftType: (data: { shift_type: string }) => void;
    handleAddStaffingRequestSchedule: (data: Schedule[]) => void;
    handleChangeStaffingRequestActiveStep: (
      newStep: StaffingRequestActiveStep,
    ) => void;
    handleChangeStaffingRequestCompletedStep: (
      completedStep: StaffingRequestActiveStep,
    ) => void;
    clearStaffingRequestStore: VoidFunction;
  };
};

export type StaffingRequestStore = StaffingRequestStoreData & ShiftStoreActions;

export const STAFFING_REQUEST_STORE_INITIAL_STATE: StaffingRequestStoreData = {
  staffingRequestData: {
    step: {
      active: STAFFING_REQUEST_ACTIVE_STEP.STAFFING_REQUEST,
      completed: [],
    },
    shift_type: SHIFT_TYPE.REGULAR,
    event_site: {
      selected_location: null,
      parking_type: undefined,
      shift_location_type: undefined,
      location_instructions: '',
      on_site_contacts: [],
      timezone: '',
    },
    schedule: [
      {
        name: '',
        start_date: undefined,
        end_date: undefined,
        repeat_end_date: undefined,
        dates: [],
        start_time: '',
        end_time: '',
        is_repeating: false,
        repeat_days: [],
        staffing_positions: [],
      },
    ],
  },
};
