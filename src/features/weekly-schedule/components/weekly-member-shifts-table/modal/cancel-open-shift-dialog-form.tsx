import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { InfoAlert } from '@/components/ui/alert/info-alert';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/form';
import { useRequestCancelOpenShift } from '@/features/weekly-schedule/api/mutations';
import { pluralize } from '@/utils/common';

const cancelShiftSchema = z.object({
  comment: z.string().min(1, 'Comment is required'),
});

type CancelOpenShiftDialogFormProps = {
  selectedShifts: Set<number>;
  onClose: VoidFunction;
  onSuccess: (canceledShiftIds: number[]) => void;
};

export function CancelOpenShiftDialogForm({
  onClose,
  selectedShifts,
  onSuccess,
}: CancelOpenShiftDialogFormProps) {
  const { mutate: cancelShifts, isPending: isCanceling } =
    useRequestCancelOpenShift();

  const selectedCount = selectedShifts.size;
  const isBatchCancel = selectedCount > 1;

  const {
    handleSubmit,
    register,
    formState: { errors },
    setValue,
  } = useForm({
    defaultValues: {
      comment: '',
    },
    resolver: zodResolver(cancelShiftSchema),
  });

  const handleClose = () => {
    setValue('comment', '');
    onClose();
  };

  const handleConfirmCancel = (comment: string) => {
    cancelShifts(
      {
        comment,
        shift_ids: Array.from(selectedShifts).map((shiftId) => shiftId),
      },
      {
        onSuccess: () => {
          onSuccess(Array.from(selectedShifts));
          handleClose();
        },
      },
    );
  };

  const handleFormSubmit = (data: { comment: string }) => {
    handleConfirmCancel(data.comment);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          {isBatchCancel
            ? `You are about to cancel ${selectedCount} ${pluralize(selectedCount, 'open shift')}. This action cannot be undone.`
            : 'You are about to cancel this open shift. This action cannot be undone.'}
        </p>
        <Textarea
          placeholder="Enter cancellation reason"
          className="min-h-[90px] w-full"
          customContent={
            <InfoAlert
              content={`When you submit a shift cancel request with your reason, it will be sent to your assigned agent for approval. Once approved, the ${pluralize(selectedCount, 'shift')} will be officially cancelled.`}
            />
          }
          registration={register('comment')}
          error={errors?.comment}
        />
        <div className="flex justify-end gap-3">
          <Button
            variant="destructive"
            type="submit"
            disabled={isCanceling}
            isLoading={isCanceling}
          >
            {isBatchCancel
              ? `Cancel ${selectedCount} ${pluralize(selectedCount, 'Open Shift')}`
              : 'Cancel Open Shift'}
          </Button>
          <Button variant="outline" onClick={handleClose}>
            Close
          </Button>
        </div>
      </div>
    </form>
  );
}
