import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { useShallow } from 'zustand/shallow';

import { type IPermission } from '@/api/company/dto/auth-dto';
import { STORE_KEYS } from '@/shared/constants';
import {
  PERMISSIONS_STORE_INITIAL_STATE,
  type PermissionGroupName,
  type PermissionGroupsOutput,
  type PermissionMode,
  type PermissionType,
  type PermissionsPolicies,
  type PermissionsStore,
} from '@/store/permissions/initial-state';
import { initializePermissionMode } from '@/store/permissions/utils';
import { convertStringToLowercase } from '@/utils/common';

const usePermissionsStore = create<PermissionsStore>()(
  devtools(
    persist(
      (set) => ({
        ...PERMISSIONS_STORE_INITIAL_STATE,
        actions: {
          mapPermissionsToGroup: (permissions: IPermission[]) => {
            set(() => {
              const newPermissions = permissions.reduce(
                (acc, { group, permission, modes }) => {
                  const permissionGroupName =
                    group.toLowerCase() as PermissionGroupName;
                  const permissionModeArray = modes.map(
                    convertStringToLowercase,
                  ) as PermissionType[];

                  if (!acc[permissionGroupName]) {
                    acc[permissionGroupName] = {} as Record<
                      PermissionsPolicies,
                      PermissionMode
                    >;
                  }

                  const permissionModes = acc[permissionGroupName] as Record<
                    string,
                    PermissionMode
                  >;

                  if (!permissionModes[permission]) {
                    permissionModes[permission] = initializePermissionMode();
                  }

                  permissionModeArray.forEach((modeType) => {
                    permissionModes[permission][modeType] = true;
                  });

                  return acc;
                },
                {} as PermissionGroupsOutput,
              );

              const commonPermissionsForWeeklyScheduleAndStaffingRequest =
                newPermissions?.shift?.apparels?.read &&
                newPermissions?.shift?.shift_settings?.read &&
                newPermissions?.outlet?.outlet_profile?.read &&
                newPermissions?.outlet?.managers?.read &&
                newPermissions?.outlet?.positions?.read &&
                newPermissions?.outlet_shifts?.staffing_request?.read;

              return {
                permissions: newPermissions,
                sidebar_policies: {
                  companyPolicy:
                    newPermissions?.company?.outlet_selection?.read,
                  staffingRequestPolicy:
                    commonPermissionsForWeeklyScheduleAndStaffingRequest &&
                    newPermissions?.outlet_shifts?.staffing_request?.write,

                  weeklySchedulePolicy:
                    commonPermissionsForWeeklyScheduleAndStaffingRequest &&
                    newPermissions?.shift?.weekly_schedule?.read,
                  timeSheetPolicy:
                    newPermissions?.timesheet?.daily_timeline?.read ||
                    newPermissions?.timesheet?.weekly_report?.read,
                },
              };
            });
          },
          clearPermissionsStore: () => {
            set(PERMISSIONS_STORE_INITIAL_STATE);
          },
        },
      }),
      {
        name: STORE_KEYS.PERMISSIONS,
        partialize: ({ actions, ...rest }) => rest,
      },
    ),
  ),
);

export const mapPermissionsToGroup = (permissions: IPermission[]) =>
  usePermissionsStore.getState().actions.mapPermissionsToGroup(permissions);

export const clearPermissionsStore = () =>
  usePermissionsStore.getState().actions.clearPermissionsStore();

export function usePermissionsData() {
  return usePermissionsStore(
    useShallow((state) => ({
      permissions: state.permissions,
      sidebar_policies: state.sidebar_policies,
    })),
  );
}

export function usePermissionsActions() {
  return usePermissionsStore((state) => state.actions);
}
