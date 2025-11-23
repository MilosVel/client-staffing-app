import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { outletsApi } from '@/api/outlets/outlets-api';
import { outletQueryKeys } from '@/features/outlets/api/queries/outlet-query-keys';
import type { GlobalFilters } from '@/types';

function getOutletList(filters: GlobalFilters) {
  return outletsApi.getOutletList(filters);
}

export function useGetOutletList({ filters }: { filters: GlobalFilters }) {
  return useQuery({
    queryKey: outletQueryKeys.outletList(JSON.stringify(filters)),
    queryFn: () => getOutletList(filters),
    placeholderData: keepPreviousData,
  });
}
