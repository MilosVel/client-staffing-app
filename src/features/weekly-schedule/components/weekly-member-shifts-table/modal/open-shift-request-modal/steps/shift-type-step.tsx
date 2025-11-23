import { type FieldError, useFormContext } from 'react-hook-form';
import type { GroupBase } from 'react-select';

import { Select } from '@/components/ui/form/select';
import { NUMBER_OF_OPEN_SHIFTS_PER_REQUEST_OPTIONS } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-config';
import type { OpenShiftSchema } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-schema';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';
import { SHIFT_TYPE_OPTIONS } from '@/shared/constants';
import type { SelectOption } from '@/types';

const formatOptionLabel = (
  shiftType: SelectOption | GroupBase<SelectOption>,
) => {
  const shiftTypeToSelect = shiftType as SelectOption;

  return (
    <div className="flex items-center gap-x-3 whitespace-pre-wrap">
      <p>
        <span className="font-lexend">{shiftTypeToSelect.label}</span> -{' '}
        <span className="text-muted-foreground">
          {shiftTypeToSelect.data?.description}
        </span>
      </p>
    </div>
  );
};

export function OpenShiftTypeStep() {
  const {
    control,
    formState: { errors },
  } = useFormContext<OpenShiftSchema>();

  return (
    <StaffingRequestCard>
      <div className="space-y-4">
        <Select
          name="shift_type"
          control={control}
          placeholder="Select shift type"
          options={SHIFT_TYPE_OPTIONS}
          label="Shift type"
          error={errors.shift_type as FieldError}
          className="py-[11px]"
          formatOptionLabel={formatOptionLabel}
        />

        <Select
          name="number_of_open_shifts"
          control={control}
          placeholder="Select number of open shifts"
          options={NUMBER_OF_OPEN_SHIFTS_PER_REQUEST_OPTIONS}
          label="Number of open shifts"
          error={errors.number_of_open_shifts as FieldError}
          className="py-[11px]"
          menuPlacement="top"
          maxMenuHeight={120}
        />
      </div>
    </StaffingRequestCard>
  );
}
