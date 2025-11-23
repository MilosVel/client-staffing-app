import { useQuery } from '@tanstack/react-query';

import { shiftsApi } from '@/api/clients/shifts-api';
import { apparelKeys } from '@/features/staffing-request/api/queries/staffing-request-query-keys';

function getApparels() {
  return shiftsApi.getApparels();
}

export function useGetApparels() {
  return useQuery({
    queryKey: apparelKeys.base,
    queryFn: getApparels,
  });
}
