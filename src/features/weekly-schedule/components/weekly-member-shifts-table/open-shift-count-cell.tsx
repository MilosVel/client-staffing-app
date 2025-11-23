import { memo } from 'react';

type OpenShiftCountCellProps = {
  shiftCount: number;
};

export const OpenShiftCountCell = memo(
  ({ shiftCount }: OpenShiftCountCellProps) => (
    <div className="py-4">
      <div className="text-center text-muted-foreground">
        <span className="font-medium">{shiftCount} </span>
        <span>{shiftCount === 1 ? 'open shift' : 'open shifts'}</span>
      </div>
    </div>
  ),
);

OpenShiftCountCell.displayName = 'OpenShiftCountCell';
