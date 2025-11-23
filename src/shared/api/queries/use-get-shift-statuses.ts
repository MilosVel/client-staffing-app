import { useQuery } from '@tanstack/react-query';

import { shiftsApi } from '@/api/clients/shifts-api';
import { sharedQueryKeys } from '@/shared/api/queries/shared-query-keys';

function getShiftsStatuses() {
  return shiftsApi.getShiftsStatuses();
}

export function useGetShiftsStatuses() {
  return useQuery({
    queryKey: sharedQueryKeys.shiftStatuses,
    queryFn: getShiftsStatuses,
  });
}
