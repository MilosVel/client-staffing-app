import { useState } from 'react';

import type { IShift } from '@/api/clients/dto/shifts-dto';
import { useDisclosure } from '@/hooks';
import { SHIFT_STATE } from '@/shared/constants';

type UseShiftDeletionProps = {
  selectedShifts: Set<number>;
  shifts: IShift[];
  onRemoveFromSelection: (shiftIds: number[]) => void;
};

export const useShiftDeletion = ({
  selectedShifts,
  shifts,
  onRemoveFromSelection,
}: UseShiftDeletionProps) => {
  const deleteShiftActions = useDisclosure();
  const [singleDeleteShiftId, setSingleDeleteShiftId] = useState<number | null>(
    null,
  );

  const filteredDraftShifts = new Set(
    Array.from(selectedShifts).filter((shiftId) => {
      const shift = shifts.find((shift) => shift.id === shiftId);
      return shift?.status === SHIFT_STATE.DRAFT_OPEN;
    }),
  );

  const handleDeleteShift = (shiftId: number) => {
    setSingleDeleteShiftId(shiftId);
    deleteShiftActions.open();
  };

  const handleBatchDelete = () => {
    if (filteredDraftShifts.size > 0) {
      setSingleDeleteShiftId(null);
      deleteShiftActions.open();
    }
  };

  const handleDeleteSuccess = (deletedShiftIds: number[]) => {
    onRemoveFromSelection(deletedShiftIds);
    setSingleDeleteShiftId(null);
  };

  return {
    deleteShiftActions,
    filteredDraftShifts,
    singleDeleteShiftId,
    handleDeleteShift,
    handleBatchDelete,
    handleDeleteSuccess,
  };
};
