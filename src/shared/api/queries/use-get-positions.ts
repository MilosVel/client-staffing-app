import { useQuery } from '@tanstack/react-query';

import { positionsApi } from '@/api/clients/positions-api';
import { sharedQueryKeys } from '@/shared/api/queries/shared-query-keys';

function getPositions() {
  return positionsApi.getPositions();
}

export function useGetPositions() {
  return useQuery({
    queryKey: sharedQueryKeys.positions,
    queryFn: getPositions,
  });
}
