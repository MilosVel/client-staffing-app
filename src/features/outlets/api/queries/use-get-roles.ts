import { useQuery } from '@tanstack/react-query';

import { rolesApi } from '@/api/outlets/roles-api';
import { rolesAndPermissionsKeys } from '@/features/outlets/api/queries/outlet-query-keys';

function getRoles() {
  return rolesApi.getRoles();
}

export function useGetRoles() {
  return useQuery({
    queryKey: rolesAndPermissionsKeys.rolesList,
    queryFn: getRoles,
  });
}
