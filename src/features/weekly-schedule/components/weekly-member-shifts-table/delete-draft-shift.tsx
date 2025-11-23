import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/form';
import { useDeleteDraftShift } from '@/features/weekly-schedule/api/mutations';

type DeleteDraftShiftProps = {
  handleCloseDeleteDraftShiftModal: VoidFunction;
  selectedShiftId: number;
};

const deleteDraftShiftSchema = z.object({
  comment: z.string().min(1, 'Comment is required'),
});

export function DeleteDraftShift({
  handleCloseDeleteDraftShiftModal,
  selectedShiftId,
}: DeleteDraftShiftProps) {
  const { mutate: handleDeleteDraftShift, isPending: isDeletingDraft } =
    useDeleteDraftShift();

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      comment: '',
    },
    resolver: zodResolver(deleteDraftShiftSchema),
  });

  const handleFormSubmit = (data: { comment: string }) => {
    handleDeleteDraftShift(
      [
        {
          shift_id: selectedShiftId as number,
          comment: data.comment,
        },
      ],
      {
        onSuccess: handleCloseDeleteDraftShiftModal,
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <Textarea
        className="min-h-[90px] w-full"
        placeholder="Enter comment"
        label="Draft delete reason"
        customLabel
        registration={register('comment')}
        error={errors?.comment}
      />
      <div className="flex justify-end gap-x-3 mt-4">
        <Button
          isLoading={isDeletingDraft}
          disabled={isDeletingDraft}
          type="submit"
          variant="destructive"
        >
          Delete draft
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleCloseDeleteDraftShiftModal}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
