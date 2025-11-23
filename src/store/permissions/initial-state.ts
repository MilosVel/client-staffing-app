import type { IPermission } from '@/api/company/dto/auth-dto';
import type { initializePermissionMode } from '@/store/permissions/utils';

export type PermissionMode = ReturnType<typeof initializePermissionMode>;
export type PermissionType = keyof PermissionMode;

export type PermissionsGroups = {
  global: {
    member_request: PermissionMode;
    member: PermissionMode;
  };
  utils: {
    location: PermissionMode;
  };
  company: {
    company_profile: PermissionMode;
    roles: PermissionMode;
    view_roles: PermissionMode;
    outlet_selection: PermissionMode;
    outlet_definitions: PermissionMode;
  };
  shift: {
    set_break: PermissionMode;
    update_time: PermissionMode;
    cancel_shift: PermissionMode;
    delete_shift: PermissionMode;
    member_position: PermissionMode;
    member_prices: PermissionMode;
    shift_type: PermissionMode;
    apparels: PermissionMode;
    shift_settings: PermissionMode;
    weekly_schedule: PermissionMode;
  };
  timesheet: {
    daily_timeline: PermissionMode;
    weekly_report: PermissionMode;
  };
  shift_tracking: {
    location_track: PermissionMode;
  };
  outlet: {
    outlet_profile: PermissionMode;
    managers: PermissionMode;
    positions_with_charges: PermissionMode;
    positions: PermissionMode;
    open_shift_charges: PermissionMode;
  };
  outlet_shifts: {
    staffing_request: PermissionMode;
    publish_shifts: PermissionMode;
  };
};

export type PermissionGroupName = keyof PermissionsGroups;
export type PermissionsPolicies = {
  [K in PermissionGroupName]: keyof PermissionsGroups[K];
}[PermissionGroupName];

export type PermissionGroupsOutput = {
  [K in PermissionGroupName]: {
    [N in PermissionsPolicies]: PermissionMode;
  };
};

export type SidebarPolicies = {
  companyPolicy: boolean;
  staffingRequestPolicy: boolean;
  weeklySchedulePolicy: boolean;
  timeSheetPolicy: boolean;
};

type PermissionsStoreData = {
  permissions: PermissionsGroups;
  sidebar_policies: SidebarPolicies;
};

type PermissionsStoreActions = {
  actions: {
    mapPermissionsToGroup: (permissions: IPermission[]) => void;
    clearPermissionsStore: VoidFunction;
  };
};

export type PermissionsStore = PermissionsStoreData & PermissionsStoreActions;

export const PERMISSIONS_STORE_INITIAL_STATE: PermissionsStoreData = {
  permissions: {} as PermissionsGroups,
  sidebar_policies: {
    companyPolicy: false,
    staffingRequestPolicy: false,
    weeklySchedulePolicy: false,
    timeSheetPolicy: false,
  },
};
