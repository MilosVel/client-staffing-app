export const notificationsQueryKeys = {
  base: ['notifications'] as const,
  pendingRequests: (requestType: string) =>
    [...notificationsQueryKeys.base, 'pendingRequests', requestType] as const,
};
