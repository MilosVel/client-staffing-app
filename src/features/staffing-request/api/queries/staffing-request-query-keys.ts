export const staffingRequestQueryKeys = {
  base: ['staffingRequest'] as const,
  staffingChoices: (outletId: number) => ['staffingChoices', outletId] as const,
  outletManagers: (outletId: number) => ['outletManagers', outletId] as const,
};

export const apparelKeys = {
  base: ['apparel'] as const,
  styles: ['apparelStyles'] as const,
};
