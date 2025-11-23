export const ROLES = {
  MAIN_MANAGER: 'Main Manager',
  OUTLET_MANAGER: 'Outlet Mananger',
  SUPERVISOR: 'Supervisor',
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];
