import { useState } from 'react';

import type { IShift } from '@/api/clients/dto/shifts-dto';

type UseShiftSelectionProps = {
  shifts: IShift[];
};

export const useShiftSelection = ({ shifts }: UseShiftSelectionProps) => {
  const [selectedShifts, setSelectedShifts] = useState<Set<number>>(new Set());

  const selectedCount = selectedShifts.size;
  const allSelected = shifts.length > 0 && selectedCount === shifts.length;
  const someSelected = selectedCount > 0 && selectedCount < shifts.length;

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const allShiftIds = new Set(shifts.map((shift) => shift.id));
      setSelectedShifts(allShiftIds);
    } else {
      setSelectedShifts(new Set());
    }
  };

  const handleSelectShift = (shiftId: number, checked: boolean) => {
    const newSelection = new Set(selectedShifts);
    if (checked) {
      newSelection.add(shiftId);
    } else {
      newSelection.delete(shiftId);
    }
    setSelectedShifts(newSelection);
  };

  const handleClearSelection = () => {
    setSelectedShifts(new Set());
  };

  const handleRemoveFromSelection = (shiftIds: number[]) => {
    const newSelection = new Set(selectedShifts);
    shiftIds.forEach((shiftId) => {
      newSelection.delete(shiftId);
    });
    setSelectedShifts(newSelection);
  };

  return {
    selectedShifts,
    selectedCount,
    allSelected,
    someSelected,
    handleSelectAll,
    handleSelectShift,
    handleClearSelection,
    handleRemoveFromSelection,
  };
};
