import { memo } from 'react';

export const EmptyOpenShiftCell = memo(() => (
  <p className="py-3 text-sm text-center text-muted-foreground">
    No open shifts
  </p>
));

EmptyOpenShiftCell.displayName = 'EmptyShiftCell';
