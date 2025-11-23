import { useQuery } from '@tanstack/react-query';

import { shiftsApi } from '@/api/clients/shifts-api';
import { weeklyScheduleQueryKeys } from '@/features/weekly-schedule/api/queries/weekly-schedule-query-keys';
import type { GlobalFilters } from '@/types';

function getMembersSchedule(filters: GlobalFilters) {
  return shiftsApi.getMembersSchedule(filters);
}

export function useGetMembersSchedule({ filters }: { filters: GlobalFilters }) {
  return useQuery({
    queryKey: weeklyScheduleQueryKeys.membersSchedule(JSON.stringify(filters)),
    queryFn: () => getMembersSchedule(filters),
    gcTime: 0,
    enabled: !!filters?.start_time,
  });
}
