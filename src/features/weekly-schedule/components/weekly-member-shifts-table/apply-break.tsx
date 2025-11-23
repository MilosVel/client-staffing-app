import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/form';
import { useApplyBreak } from '@/features/weekly-schedule/api/mutations/use-apply-break';
import { useWeeklyScheduleData } from '@/store';

const applyBreakSchema = z.object({
  reason: z.string().min(1, 'Reason is required'),
});

type ApplyBreakFormValues = z.infer<typeof applyBreakSchema>;

type ApplyBreakProps = {
  handleCloseApplyBreakModal: VoidFunction;
};

export function ApplyBreak({ handleCloseApplyBreakModal }: ApplyBreakProps) {
  const { mutate: handleApplyBreak, isPending: isApplyingBreak } =
    useApplyBreak();
  const { applyBreakData } = useWeeklyScheduleData();
  const {
    handleSubmit,
    register,
    formState: { errors, isDirty },
  } = useForm({
    defaultValues: {
      reason: '',
    },
    resolver: zodResolver(applyBreakSchema),
  });

  const handleFormSubmit = (data: ApplyBreakFormValues) => {
    handleApplyBreak(
      {
        shift_id: applyBreakData?.shift_id as number,
        reason: data.reason,
        apply_break: true,
      },
      {
        onSuccess: handleCloseApplyBreakModal,
      },
    );
  };
  const isFormDisabled = isApplyingBreak || !isDirty;

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="space-y-4">
        <Textarea
          className="min-h-[90px] w-full"
          placeholder="Enter reason"
          label="Reason"
          registration={register('reason')}
          error={errors?.reason}
        />
      </div>

      <div className="flex justify-end gap-x-3 mt-6">
        <Button
          isLoading={isApplyingBreak}
          disabled={isFormDisabled}
          type="submit"
        >
          Apply Break
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleCloseApplyBreakModal}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
