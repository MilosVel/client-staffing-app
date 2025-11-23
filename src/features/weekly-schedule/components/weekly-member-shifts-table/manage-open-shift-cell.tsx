import { memo } from 'react';

import type { IWeeklyOpenShift } from '@/api/clients/dto/shifts-dto';
import { getOpenShiftCountLabel } from '@/features/weekly-schedule/utils/get-open-shift-count-label';
import { getOpenShiftsCount } from '@/features/weekly-schedule/utils/get-open-shifts-count';

type ManageOpenShiftCellProps = {
  openShift: IWeeklyOpenShift;
  onManageShift: VoidFunction;
};

export const ManageOpenShiftCell = memo(
  ({ openShift, onManageShift }: ManageOpenShiftCellProps) => {
    const { openShiftsCount, draftShiftsCount } = getOpenShiftsCount(
      openShift?.shifts ?? [],
    );

    const shiftCountText = getOpenShiftCountLabel(
      openShiftsCount,
      draftShiftsCount,
    );

    return (
      <button
        onClick={onManageShift}
        className="group flex w-full items-center justify-center gap-2 rounded-lg bg-primary/10 py-3 transition-all hover:bg-primary/20 cursor-pointer"
      >
        <div className="text-center">
          <p className="font-semibold text-primary">Manage shifts</p>
          <p className="text-sm text-primary">{shiftCountText}</p>
        </div>
      </button>
    );
  },
);

ManageOpenShiftCell.displayName = 'ManageOpenShiftCell';
