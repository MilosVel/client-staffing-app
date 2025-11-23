import { useQuery } from '@tanstack/react-query';

import { outletsApi } from '@/api/outlets/outlets-api';
import { staffingRequestQueryKeys } from '@/features/staffing-request/api/queries/staffing-request-query-keys';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';

function getOutletManagers(outletId: number) {
  return outletsApi.getOutletManagers(outletId);
}

export function useGetOutletManagers() {
  const { data: outlet } = useGetCurrentOutletDetails();

  return useQuery({
    queryKey: staffingRequestQueryKeys.outletManagers(outlet?.id as number),
    queryFn: () => getOutletManagers(outlet?.id as number),
    enabled: !!outlet?.id,
  });
}
