export const STORE_KEYS = {
  AUTH: 'client-auth-storage',
  THEME: 'client-theme-storage',
  TOKEN: 'client-token-storage',
  PERMISSIONS: 'client-permissions-storage',
  WEEKLY_SCHEDULE: 'client-weekly-schedule-storage',
  STAFFING_REQUEST: 'client-staffing-request-storage',
} as const;

export const SESSION_STORAGE_KEYS = {
  DAILY_TIMESHEET: 'client-daily-timeline',
  WEEKLY_TIMESHEET: 'client-weekly-report',
  WEEKLY_SCHEDULE: 'client-weekly-schedule',
} as const;
