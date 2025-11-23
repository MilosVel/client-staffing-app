export const outletQueryKeys = {
  base: ['outlets'] as const,
  outletList: (filters: string) =>
    [...outletQueryKeys.base, 'outletList', filters] as const,
  outletStatus: ['outletStatus'] as const,
  businessTypes: ['businessTypes'] as const,
  contactTypes: ['contactTypes'] as const,
};

export const rolesAndPermissionsKeys = {
  base: ['rolesAndPermissions'] as const,
  rolesList: ['rolesList'] as const,
  permissionsModes: ['permissionsModes'] as const,
  rolePermissions: (roleId: number) => ['roleId', roleId] as const,
};
