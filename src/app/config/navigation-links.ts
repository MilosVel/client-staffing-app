import {
  CalendarClock,
  CalendarPlus2,
  CalendarSearch,
  Lock,
  type LucideIcon,
} from 'lucide-react';

import { appRoutes } from '@/app/config/app-routes';
import type {
  PermissionsGroups,
  SidebarPolicies,
} from '@/store/permissions/initial-state';

type AppLinkGroup = 'Overview' | 'General';

export type AppLinkItem = {
  name: string;
  path: string | ((permissions: PermissionsGroups) => string);
  icon: LucideIcon;
  group: AppLinkGroup;
  checkPolicy: (policies: SidebarPolicies) => boolean;
};
export type ResolvedAppLinkItem = Omit<AppLinkItem, 'path'> & { path: string };

export const initialSidebarLinks: AppLinkItem[] = [
  {
    name: 'Outlets',
    icon: Lock,
    path: appRoutes.main.outletsList,
    group: 'General',
    checkPolicy: (policies: SidebarPolicies) => policies?.companyPolicy,
  },
  {
    name: 'Staffing request',
    icon: CalendarPlus2,
    path: appRoutes.main.staffing,
    group: 'Overview',
    checkPolicy: (policies: SidebarPolicies) => policies?.staffingRequestPolicy,
  },
  {
    name: 'Timesheet',
    icon: CalendarClock,
    path: (permissions) =>
      permissions?.timesheet?.daily_timeline?.read
        ? appRoutes.main.timesheet.dailyShiftTimeline.list
        : appRoutes.main.timesheet.weeklyReportOverview.list,
    group: 'Overview',
    checkPolicy: (policies: SidebarPolicies) => policies.timeSheetPolicy,
  },
  {
    name: 'Weekly schedule',
    icon: CalendarSearch,
    path: appRoutes.main.weeklySchedule,
    group: 'Overview',
    checkPolicy: (policies: SidebarPolicies) => policies?.weeklySchedulePolicy,
  },
];
