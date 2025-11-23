import { useQuery } from '@tanstack/react-query';

import { shiftsApi } from '@/api/clients/shifts-api';
import { apparelKeys } from '@/features/staffing-request/api/queries/staffing-request-query-keys';

function getApparelStyles() {
  return shiftsApi.getApparelStyles();
}

export function useGetApparelStyles() {
  return useQuery({
    queryKey: apparelKeys.styles,
    queryFn: getApparelStyles,
  });
}
