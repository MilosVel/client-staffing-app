import { useQuery } from '@tanstack/react-query';

import { outletsApi } from '@/api/outlets/outlets-api';
import { sharedQueryKeys } from '@/shared/api/queries/shared-query-keys';
import { useAuthData } from '@/store';

function getCurrentOutletDetails() {
  return outletsApi.getCurrentOutletDetails();
}

export function useGetCurrentOutletDetails() {
  const { outlet } = useAuthData();

  return useQuery({
    queryKey: sharedQueryKeys.currentOutletDetails(outlet?.id as number),
    queryFn: getCurrentOutletDetails,
    enabled: !!outlet?.id,
  });
}
