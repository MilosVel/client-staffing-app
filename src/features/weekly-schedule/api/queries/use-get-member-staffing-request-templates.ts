import { useQuery } from '@tanstack/react-query';

import { shiftsApi } from '@/api/clients/shifts-api';
import { weeklyScheduleQueryKeys } from '@/features/weekly-schedule/api/queries/weekly-schedule-query-keys';
import type { GlobalFilters } from '@/types';

function getMemberStaffingRequestTemplates(filters: GlobalFilters) {
  return shiftsApi.getMemberStaffingRequestTemplates(filters);
}

export function useGetMemberStaffingRequestTemplates({
  filters,
}: {
  filters: GlobalFilters;
}) {
  return useQuery({
    queryKey: weeklyScheduleQueryKeys.memberStaffingRequestTemplates(
      JSON.stringify(filters),
    ),
    queryFn: () => getMemberStaffingRequestTemplates(filters),
  });
}
