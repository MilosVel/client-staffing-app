import { useQuery } from '@tanstack/react-query';

import { positionsApi } from '@/api/clients/positions-api';
import { sharedQueryKeys } from '@/shared/api/queries/shared-query-keys';
import { useAuthData } from '@/store';

function getOutletsPositions() {
  return positionsApi.getOutletsPositions();
}

export function useGetOutletsPositions() {
  const { outlet } = useAuthData();

  return useQuery({
    queryKey: sharedQueryKeys.outletsPositions(outlet?.id as number),
    queryFn: getOutletsPositions,
    enabled: !!outlet?.id,
  });
}
