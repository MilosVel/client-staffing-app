import { useQuery } from '@tanstack/react-query';

import { outletsApi } from '@/api/outlets/outlets-api';
import { outletQueryKeys } from '@/features/outlets/api/queries/outlet-query-keys';

function getOutletStatus() {
  return outletsApi.getOutletStatus();
}

export function useGetOutletStatus() {
  return useQuery({
    queryKey: outletQueryKeys.outletStatus,
    queryFn: getOutletStatus,
  });
}
