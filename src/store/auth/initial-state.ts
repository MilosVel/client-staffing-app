import type {
  IManager,
  IOutlet,
  IPermission,
} from '@/api/company/dto/auth-dto';

type AuthStoreData = {
  outlet: IOutlet;
  manager: IManager;
  permissions: IPermission[];
};

type AuthStoreActions = {
  actions: {
    setOutlet: (response: IOutlet) => void;
    setManager: (response: IManager) => void;
    setPermissions: (response: IPermission[]) => void;
    clearAuthStore: VoidFunction;
  };
};

export type AuthStore = AuthStoreActions & AuthStoreData;

export const AUTH_STORE_INITIAL_STATE: AuthStoreData = {
  outlet: {
    week_start_day: '',
    type: null,
    name: '',
    phone_number: '',
    email: '',
    contact_type: null,
    status: null,
    id: null,
    timezone: '',
    company: {
      name: '',
      id: null,
      logo_url: '',
    },
    role: {
      name: '',
      id: null,
    },
    street_number: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    geofence_radius_in_meters: 0,
    unpaid_break_in_minutes: 0,
    min_shift_length_in_minutes: null,
    max_shift_length_in_minutes: null,
    measured_break: false,
    default_min_shift_length: false,
    default_max_shift_length: false,
    break_after_work_period_in_minutes: 0,
    break_duration_in_minutes: 0,
    break_type: '',
  },
  manager: {
    title: '',
    full_name: '',
    phone_number: '',
    status: null,
    id: null,
    user: {
      email: '',
      id: null,
    },
  },
  permissions: [],
};
