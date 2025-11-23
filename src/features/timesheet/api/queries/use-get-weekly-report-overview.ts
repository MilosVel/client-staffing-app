import { useQuery } from '@tanstack/react-query';

import { shiftsApi } from '@/api/clients/shifts-api';
import { timesheetQueryKeys } from '@/features/timesheet/api/queries/timesheet-query-keys';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import type { GlobalFilters } from '@/types';

function getWeeklyReportOverview(filters: GlobalFilters) {
  return shiftsApi.getWeeklyReportOverview(filters);
}

export function useGetWeeklyReportOverview({
  filters,
}: {
  filters: GlobalFilters;
}) {
  const { data: outlet } = useGetCurrentOutletDetails();

  return useQuery({
    queryKey: timesheetQueryKeys.weeklyReportOverview(
      JSON.stringify({ ...filters, outletId: outlet?.id }),
    ),
    queryFn: () => getWeeklyReportOverview(filters),
    enabled: !!outlet?.id && !!filters.start_time,
  });
}
