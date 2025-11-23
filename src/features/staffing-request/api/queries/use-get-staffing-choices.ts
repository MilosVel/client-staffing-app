import { useQuery } from '@tanstack/react-query';

import { shiftsApi } from '@/api/clients/shifts-api';
import { staffingRequestQueryKeys } from '@/features/staffing-request/api/queries/staffing-request-query-keys';

function getStaffingChoices(outletId: number) {
  return shiftsApi.getStaffingChoices(outletId);
}

export function useGetStaffingChoices({ outletId }: { outletId: number }) {
  return useQuery({
    queryKey: staffingRequestQueryKeys.staffingChoices(outletId),
    queryFn: () => getStaffingChoices(outletId),
  });
}
