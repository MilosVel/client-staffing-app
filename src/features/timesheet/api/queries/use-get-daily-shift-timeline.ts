import { useQuery } from '@tanstack/react-query';

import { shiftsApi } from '@/api/clients/shifts-api';
import { timesheetQueryKeys } from '@/features/timesheet/api/queries/timesheet-query-keys';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import type { GlobalFilters } from '@/types';

function getDailyShiftTimeline(filters: GlobalFilters) {
  return shiftsApi.getDailyShiftTimeline(filters);
}

export function useGetDailyShiftTimeline({
  filters,
}: {
  filters: GlobalFilters;
}) {
  const { data: outlet } = useGetCurrentOutletDetails();

  return useQuery({
    queryKey: timesheetQueryKeys.dailyShiftTimeLineList(
      JSON.stringify({ ...filters, outletId: outlet?.id }),
    ),
    queryFn: () => getDailyShiftTimeline(filters),
    enabled: !!outlet?.id && !!filters?.start_time,
  });
}
