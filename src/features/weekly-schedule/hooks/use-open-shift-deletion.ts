import { useState } from 'react';

import { useDeleteDraftShift } from '@/features/weekly-schedule/api/mutations';
import { useDisclosure } from '@/hooks';

type UseOpenShiftDeletionProps = {
  selectedShifts: Set<number>;
  onSuccess: (deletedShiftIds: number[]) => void;
};

export const useOpenShiftDeletion = ({
  selectedShifts,
  onSuccess,
}: UseOpenShiftDeletionProps) => {
  const [shiftToDelete, setShiftToDelete] = useState<number | null>(null);

  const { mutate: deleteShifts, isPending: isDeleting } = useDeleteDraftShift();
  const deleteShiftActions = useDisclosure();

  const selectedCount = selectedShifts.size;
  const isBatchDelete = selectedCount > 1;

  const handleDeleteShift = (shiftId: number) => {
    setShiftToDelete(shiftId);
    deleteShiftActions.open();
  };

  const handleBatchDelete = () => {
    if (selectedShifts.size > 0) {
      setShiftToDelete(null);
      deleteShiftActions.open();
    }
  };

  const handleConfirmDelete = (comment: string) => {
    if (isBatchDelete) {
      const shiftsToDelete = Array.from(selectedShifts).map((shiftId) => ({
        shift_id: shiftId,
        comment,
      }));

      deleteShifts(shiftsToDelete, {
        onSuccess: () => {
          onSuccess(Array.from(selectedShifts));
          deleteShiftActions.close();
        },
      });
    } else {
      if (shiftToDelete) {
        deleteShifts([{ shift_id: shiftToDelete, comment }], {
          onSuccess: () => {
            deleteShiftActions.close();
            setShiftToDelete(null);
            onSuccess([shiftToDelete]);
          },
        });
      }
    }
  };

  return {
    isDeleting,
    isBatchDelete,
    selectedCount,
    deleteShiftActions,
    handleDeleteShift,
    handleBatchDelete,
    handleConfirmDelete,
  };
};
