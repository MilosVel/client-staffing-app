import { memo } from 'react';

import type { IWeeklyOpenShift } from '@/api/clients/dto/shifts-dto';
import { getOpenShiftCountLabel } from '@/features/weekly-schedule/utils/get-open-shift-count-label';
import { getOpenShiftsCount } from '@/features/weekly-schedule/utils/get-open-shifts-count';

type ViewOpenShiftCellProps = {
  openShift: IWeeklyOpenShift;
  onViewShift: VoidFunction;
};

export const ViewOpenShiftCell = memo(
  ({ openShift, onViewShift }: ViewOpenShiftCellProps) => {
    const { openShiftsCount, draftShiftsCount } = getOpenShiftsCount(
      openShift?.shifts ?? [],
    );

    const shiftCountText = getOpenShiftCountLabel(
      openShiftsCount,
      draftShiftsCount,
    );

    return (
      <button
        onClick={onViewShift}
        className="group cursor-pointer flex w-full items-center justify-center gap-2 rounded-lg bg-purple/10 py-3 hover:bg-purple/20"
      >
        <div className="text-center">
          <p className="font-semibold text-purple">View shifts</p>
          <p className="text-sm text-purple">{shiftCountText}</p>
        </div>
      </button>
    );
  },
);

ViewOpenShiftCell.displayName = 'ViewOpenShiftCell';
