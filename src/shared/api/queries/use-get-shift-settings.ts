import { useQuery } from '@tanstack/react-query';

import { shiftsApi } from '@/api/clients/shifts-api';
import { sharedQueryKeys } from '@/shared/api/queries/shared-query-keys';
import { useAuthData } from '@/store';

function getShiftSettings() {
  return shiftsApi.getShiftSettings();
}

export function useGetShiftSettings() {
  const { outlet } = useAuthData();

  return useQuery({
    queryKey: sharedQueryKeys.shiftSettings(outlet?.id as number),
    queryFn: getShiftSettings,
    enabled: !!outlet?.id,
  });
}
