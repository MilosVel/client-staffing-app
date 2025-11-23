import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/form';
import { useDeleteDraftShift } from '@/features/weekly-schedule/api/mutations';
import { pluralize } from '@/utils/common';

const deleteShiftSchema = z.object({
  comment: z.string().min(1, 'Comment is required'),
});

type DeleteShiftDialogFormProps = {
  selectedShifts: Set<number>;
  onClose: VoidFunction;
  onSuccess: (deletedShiftIds: number[]) => void;
};

export function DeleteShiftDialogForm({
  onClose,
  selectedShifts,
  onSuccess,
}: DeleteShiftDialogFormProps) {
  const { mutate: deleteShifts, isPending: isDeleting } = useDeleteDraftShift();

  const selectedCount = selectedShifts.size;
  const isBatchDelete = selectedCount > 1;

  const {
    handleSubmit,
    register,
    formState: { errors },
    setValue,
  } = useForm({
    defaultValues: {
      comment: '',
    },
    resolver: zodResolver(deleteShiftSchema),
  });

  const handleClose = () => {
    setValue('comment', '');
    onClose();
  };

  const handleConfirmDelete = (comment: string) => {
    const shiftsToDelete = Array.from(selectedShifts).map((shiftId) => ({
      shift_id: shiftId,
      comment,
    }));

    deleteShifts(shiftsToDelete, {
      onSuccess: () => {
        onSuccess(Array.from(selectedShifts));
        handleClose();
      },
    });
  };

  const handleFormSubmit = (data: { comment: string }) => {
    handleConfirmDelete(data.comment);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          {isBatchDelete
            ? `You are about to delete ${selectedCount} ${pluralize(selectedCount, 'draft shift')}. This action cannot be undone.`
            : 'You are about to delete this draft shift. This action cannot be undone.'}
        </p>
        <Textarea
          placeholder="Enter deletion reason"
          className="min-h-[90px] w-full"
          registration={register('comment')}
          error={errors?.comment}
        />
        <div className="flex justify-end gap-3">
          <Button
            variant="destructive"
            type="submit"
            disabled={isDeleting}
            isLoading={isDeleting}
          >
            {isBatchDelete
              ? `Delete ${selectedCount} ${pluralize(selectedCount, 'Draft Shift')}`
              : 'Delete Draft Shift'}
          </Button>
          <Button variant="outline" onClick={handleClose}>
            Close
          </Button>
        </div>
      </div>
    </form>
  );
}
