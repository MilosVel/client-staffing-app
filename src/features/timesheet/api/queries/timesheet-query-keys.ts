export const timesheetQueryKeys = {
  base: ['timesheet'] as const,
  dailyShiftTimeLineList: (filters: string) =>
    [...timesheetQueryKeys.base, 'dailyShiftTimeline', filters] as const,
  weeklyReportOverview: (filters: string) =>
    [...timesheetQueryKeys.base, 'weeklyReportOverview', filters] as const,
  memberLocationTrack: (queryParams: string) =>
    [...timesheetQueryKeys.base, 'memberLocationTrack', queryParams] as const,
};
