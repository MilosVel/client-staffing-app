import { useQuery } from '@tanstack/react-query';

import { companyApi } from '@/api/company/company-api';
import { authQueryKeys } from '@/features/auth/api/queries/auth-query-keys';
import { useAuthData } from '@/store';

function getCurrentClient() {
  return companyApi.getCurrentClient();
}

export function useGetCurrentClient() {
  const { manager } = useAuthData();

  return useQuery({
    queryKey: authQueryKeys.currentClient(manager.id as number),
    queryFn: getCurrentClient,
    enabled: !!manager.user.id,
  });
}
