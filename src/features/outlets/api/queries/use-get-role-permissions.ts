import { useQuery } from '@tanstack/react-query';

import type { IPermission } from '@/api/company/dto/auth-dto';
import { rolesApi } from '@/api/outlets/roles-api';
import { rolesAndPermissionsKeys } from '@/features/outlets/api/queries/outlet-query-keys';

function getRolePermissions(roleId: number): Promise<IPermission[]> {
  return rolesApi.getRolePermissions(roleId);
}

export function useGetRolePermissions({
  roleId,
  isEnabled,
}: {
  roleId: number;
  isEnabled: boolean;
}) {
  return useQuery({
    queryKey: rolesAndPermissionsKeys.rolePermissions(roleId),
    queryFn: () => getRolePermissions(roleId),
    enabled: isEnabled,
  });
}
