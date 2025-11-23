import { useQuery } from '@tanstack/react-query';

import { outletsApi } from '@/api/outlets/outlets-api';
import { outletQueryKeys } from '@/features/outlets/api/queries/outlet-query-keys';

function getOutletBusinessTypes() {
  return outletsApi.getOutletBusinessTypes();
}

export function useGetOutletBusinessTypes() {
  return useQuery({
    queryKey: outletQueryKeys.businessTypes,
    queryFn: getOutletBusinessTypes,
  });
}
