import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import type { IWeeklyPosition } from '@/api/clients/dto/shifts-dto';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { useUpdateShiftPosition } from '@/features/weekly-schedule/api/mutations';
import {
  convertUppercaseToCapitalize,
  createSelectOption,
} from '@/utils/common';

type UpdateShiftPositionProps = {
  handleCloseUpdatePositionModal: VoidFunction;
  selectedShiftId: number;
  selectedShiftPositionId: number;
  memberPositions: IWeeklyPosition[];
};

const updatePositionSchema = z.object({
  comment: z.string().min(1, 'Comment is required'),
  position_id: z.string().min(1, 'Position is required'),
});

export function UpdateShiftPosition({
  handleCloseUpdatePositionModal,
  selectedShiftId,
  selectedShiftPositionId,
  memberPositions,
}: UpdateShiftPositionProps) {
  const positionsSelectOptions = useMemo(() => {
    return createSelectOption(memberPositions, (position) => ({
      label: convertUppercaseToCapitalize(position.position.name),
      value: String(position.position_id),
    }));
  }, [memberPositions]);

  const { mutate: handleUpdatePosition, isPending: isUpdatingPosition } =
    useUpdateShiftPosition();

  const {
    handleSubmit,
    register,
    control,
    formState: { errors, dirtyFields },
  } = useForm({
    defaultValues: {
      comment: '',
      position_id: String(selectedShiftPositionId),
    },
    resolver: zodResolver(updatePositionSchema),
  });

  const handleFormSubmit = (data: { comment: string; position_id: string }) => {
    handleUpdatePosition(
      {
        shift_id: selectedShiftId,
        comment: data.comment,
        position_id: parseInt(data.position_id),
      },
      {
        onSuccess: handleCloseUpdatePositionModal,
      },
    );
  };

  const isUpdateButtonDisabled = isUpdatingPosition || !dirtyFields.position_id;

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="space-y-3">
        <Select
          name="position_id"
          control={control}
          placeholder="Select position"
          options={positionsSelectOptions}
          label="Position"
          error={errors.position_id}
          className="py-[9px]"
        />
        <Textarea
          className="min-h-[90px] w-full"
          placeholder="Enter comment"
          label="Position change reason"
          registration={register('comment')}
          error={errors?.comment}
        />
      </div>

      <div className="flex justify-end gap-x-3 mt-4">
        <Button
          isLoading={isUpdatingPosition}
          disabled={isUpdateButtonDisabled}
          type="submit"
        >
          Update position
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleCloseUpdatePositionModal}
        >
          Close
        </Button>
      </div>
    </form>
  );
}
