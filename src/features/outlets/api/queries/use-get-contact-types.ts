import { useQuery } from '@tanstack/react-query';

import { outletsApi } from '@/api/outlets/outlets-api';
import { outletQueryKeys } from '@/features/outlets/api/queries/outlet-query-keys';

function getContactTypes() {
  return outletsApi.getContactTypes();
}

export function useGetContactTypes() {
  return useQuery({
    queryKey: outletQueryKeys.contactTypes,
    queryFn: getContactTypes,
  });
}
