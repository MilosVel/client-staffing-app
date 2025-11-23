export const weeklyScheduleQueryKeys = {
  base: ['weeklySchedule'] as const,
  weeklyMemberShifts: (filters: string) =>
    [...weeklyScheduleQueryKeys.base, 'weeklyMemberShifts', filters] as const,
  weeklyOpenShifts: (filters: string) =>
    [...weeklyScheduleQueryKeys.base, 'weeklyOpenShifts', filters] as const,
  weeklyOpenShift: (filters: string) =>
    [...weeklyScheduleQueryKeys.base, 'weeklyOpenShift', filters] as const,
  membersSchedule: (filters: string) =>
    [...weeklyScheduleQueryKeys.base, 'membersSchedule', filters] as const,
  memberStaffingRequestTemplates: (filters: string) =>
    [
      ...weeklyScheduleQueryKeys.base,
      'memberStaffingRequestTemplates',
      filters,
    ] as const,
};
