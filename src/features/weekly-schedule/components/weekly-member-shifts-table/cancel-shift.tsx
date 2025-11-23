import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { InfoAlert } from '@/components/ui/alert/info-alert';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/form';
import { useCancelAssignedShifts } from '@/features/weekly-schedule/api/mutations';

type CancelShiftProps = {
  handleCloseCancelShiftModal: VoidFunction;
  selectedShiftId: number;
};

const cancelShiftSchema = z.object({
  comment: z.string().min(1, 'Comment is required'),
});

export function CancelShift({
  handleCloseCancelShiftModal,
  selectedShiftId,
}: CancelShiftProps) {
  const { mutate: handleCancelShift, isPending: isCancelingShift } =
    useCancelAssignedShifts();

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      comment: '',
    },
    resolver: zodResolver(cancelShiftSchema),
  });

  const handleFormSubmit = (data: { comment: string }) => {
    handleCancelShift(
      {
        shift_ids: [selectedShiftId],
        comment: data.comment,
      },
      {
        onSuccess: handleCloseCancelShiftModal,
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <Textarea
        className="min-h-[90px] w-full"
        placeholder="Enter comment"
        label="Cancel shift reason"
        customContent={
          <InfoAlert
            content={`When you submit a shift cancel request with your reason, it will be sent to your assigned agent for approval. Once approved, the shift will be officially cancelled.`}
          />
        }
        customLabel
        registration={register('comment')}
        error={errors?.comment}
      />
      <div className="flex justify-end gap-x-3 mt-4">
        <Button
          isLoading={isCancelingShift}
          disabled={isCancelingShift}
          type="submit"
          variant="destructive"
        >
          Cancel shift
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleCloseCancelShiftModal}
        >
          Close
        </Button>
      </div>
    </form>
  );
}
