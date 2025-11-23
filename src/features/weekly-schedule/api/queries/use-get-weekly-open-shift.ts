import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { shiftsApi } from '@/api/clients/shifts-api';
import { weeklyScheduleQueryKeys } from '@/features/weekly-schedule/api/queries/weekly-schedule-query-keys';
import type { GlobalFilters } from '@/types';

function getWeeklyOpenShift(filters: GlobalFilters) {
  return shiftsApi.getWeeklyOpenShift(filters);
}

export function useGetWeeklyOpenShift({ filters }: { filters: GlobalFilters }) {
  return useQuery({
    queryKey: weeklyScheduleQueryKeys.weeklyOpenShift(
      JSON.stringify(filters.start_time),
    ),
    queryFn: () => getWeeklyOpenShift(filters),
    placeholderData: keepPreviousData,
    gcTime: 0,
    enabled: !!filters.start_time,
  });
}
