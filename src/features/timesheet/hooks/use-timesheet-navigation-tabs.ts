import type { NavigationTab } from '@/features/timesheet/config';
import { TIMESHEET_TABS } from '@/features/timesheet/config';
import { usePermissionsData } from '@/store/permissions/permissions-store';

export function useTimeSheetNavigationTabs() {
  const { permissions } = usePermissionsData();

  const timeSheetNavigationTabs = TIMESHEET_TABS.reduce(
    (initialValue: NavigationTab[], currentValue) => {
      const isPolicyFound = currentValue.checkPolicy(permissions);
      if (isPolicyFound) initialValue.push(currentValue);

      return initialValue;
    },
    [],
  );

  return { timeSheetNavigationTabs };
}
