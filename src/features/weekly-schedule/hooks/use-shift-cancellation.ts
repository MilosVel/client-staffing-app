import { useState } from 'react';

import type { IShift } from '@/api/clients/dto/shifts-dto';
import { useDisclosure } from '@/hooks';
import { SHIFT_STATE } from '@/shared/constants';

type UseShiftCancellationProps = {
  selectedShifts: Set<number>;
  shifts: IShift[];
  onRemoveFromSelection: (shiftIds: number[]) => void;
};

export const useShiftCancellation = ({
  selectedShifts,
  shifts,
  onRemoveFromSelection,
}: UseShiftCancellationProps) => {
  const cancelShiftActions = useDisclosure();
  const [singleCancelShiftId, setSingleCancelShiftId] = useState<number | null>(
    null,
  );

  const filteredOpenShifts = new Set(
    Array.from(selectedShifts).filter((shiftId) => {
      const shift = shifts.find((shift) => shift.id === shiftId);
      return shift?.status === SHIFT_STATE.OPEN;
    }),
  );

  const handleCancelShift = (shiftId: number) => {
    setSingleCancelShiftId(shiftId);
    cancelShiftActions.open();
  };

  const handleBatchCancel = () => {
    if (filteredOpenShifts.size > 0) {
      setSingleCancelShiftId(null);
      cancelShiftActions.open();
    }
  };

  const handleCancelSuccess = (canceledShiftIds: number[]) => {
    onRemoveFromSelection(canceledShiftIds);
    setSingleCancelShiftId(null);
  };

  return {
    cancelShiftActions,
    filteredOpenShifts,
    singleCancelShiftId,
    handleCancelShift,
    handleBatchCancel,
    handleCancelSuccess,
  };
};
