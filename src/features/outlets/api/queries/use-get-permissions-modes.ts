import { useQuery } from '@tanstack/react-query';

import { rolesApi } from '@/api/outlets/roles-api';
import { rolesAndPermissionsKeys } from '@/features/outlets/api/queries/outlet-query-keys';

function getPermissionsModes() {
  return rolesApi.getPermissionsModes();
}

export function useGetPermissionsModes() {
  return useQuery({
    queryKey: rolesAndPermissionsKeys.permissionsModes,
    queryFn: getPermissionsModes,
  });
}
