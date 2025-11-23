export const sharedQueryKeys = {
  shiftStatuses: ['shiftStatuses'] as const,
  positions: ['positions'] as const,
  outletsPositions: (outletId: number) =>
    ['outletsPositions', outletId] as const,
  shiftSettings: (outletId: number) => ['shiftSettings', outletId] as const,
  currentOutletDetails: (outletId: number) =>
    ['outletDetails', outletId] as const,
  timezone: (params: string) => ['timezone', params] as const,
};
