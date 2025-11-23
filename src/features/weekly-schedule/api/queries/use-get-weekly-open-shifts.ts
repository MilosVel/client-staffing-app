import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { shiftsApi } from '@/api/clients/shifts-api';
import { weeklyScheduleQueryKeys } from '@/features/weekly-schedule/api/queries/weekly-schedule-query-keys';
import type { GlobalFilters } from '@/types';

function getWeeklyOpenShifts(filters: GlobalFilters) {
  return shiftsApi.getWeeklyOpenShifts(filters);
}

export function useGetWeeklyOpenShifts({
  filters,
}: {
  filters: GlobalFilters;
}) {
  return useQuery({
    queryKey: weeklyScheduleQueryKeys.weeklyOpenShifts(
      JSON.stringify(filters.start_time),
    ),
    queryFn: () => getWeeklyOpenShifts(filters),
    placeholderData: keepPreviousData,
    gcTime: 0,
    enabled: !!filters.start_time,
  });
}
