export const authQueryKeys = {
  base: ['auth'] as const,
  currentClient: (clientId: number) =>
    [...authQueryKeys.base, 'currentClient', clientId] as const,
};
