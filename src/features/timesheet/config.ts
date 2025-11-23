import { CalendarCheck2, CalendarDays, type LucideIcon } from 'lucide-react';

import type { PermissionsGroups } from '@/store/permissions/initial-state';
import type { GlobalFilters } from '@/types';

export type NavigationTab = {
  name: string;
  icon: LucideIcon;
  checkPolicy: (permissions: PermissionsGroups) => boolean;
};

export const TIMESHEET_TABS: NavigationTab[] = [
  {
    name: 'daily-timeline',
    icon: CalendarDays,
    checkPolicy: (permissions: PermissionsGroups) =>
      permissions?.timesheet?.daily_timeline?.read,
  },
  {
    name: 'weekly-report',
    icon: CalendarCheck2,
    checkPolicy: (permissions: PermissionsGroups) =>
      permissions?.timesheet?.weekly_report?.read,
  },
];

export const DEFAULT_GEOFENCE_RADIUS = 100;

export const createInitialReportsFilters = (startTime: string) => {
  return {
    page_size: 20,
    page: 1,
    name: '',
    position_id: '',
    start_time: startTime,
    sort: 'order_by=NAME&sort=ASC',
  } as GlobalFilters;
};

export const DAILY_REPORT_SORTING_OPTIONS = [
  {
    value: 'order_by=NAME&sort=ASC',
    label: 'Name - Ascending',
  },
  {
    value: 'order_by=NAME&sort=DESC',
    label: 'Name - Descending',
  },
  {
    value: 'order_by=POSITION&sort=ASC',
    label: 'Position - Ascending',
  },
  {
    value: 'order_by=POSITION&sort=DESC',
    label: 'Position - Descending',
  },
  {
    value: 'order_by=HOURLY_RATE&sort=ASC',
    label: 'Hourly Charge - Ascending',
  },
  {
    value: 'order_by=HOURLY_RATE&sort=DESC',
    label: 'Hourly Charge - Descending',
  },
];

export const WEEKLY_REPORT_SORTING_OPTIONS = [
  {
    value: 'order_by=NAME&sort=ASC',
    label: 'Name - Ascending',
  },
  {
    value: 'order_by=NAME&sort=DESC',
    label: 'Name - Descending',
  },
  {
    value: 'order_by=HOURLY_RATE&sort=ASC',
    label: 'Hourly Charge - Ascending',
  },
  {
    value: 'order_by=HOURLY_RATE&sort=DESC',
    label: 'Hourly Charge - Descending',
  },
  {
    value: 'order_by=TOTAL_HOURS&sort=ASC',
    label: 'Total hours - Ascending',
  },
  {
    value: 'order_by=TOTAL_HOURS&sort=DESC',
    label: 'Total hours - Descending',
  },
  {
    value: 'order_by=TOTAL_PAY&sort=ASC',
    label: 'Total pay - Ascending',
  },
  {
    value: 'order_by=TOTAL_PAY&sort=DESC',
    label: 'Total pay - Descending',
  },
];
