import { type FieldError, useFormContext } from 'react-hook-form';
import type { GroupBase } from 'react-select';

import { Select } from '@/components/ui/form/select';
import type { SingleShiftSchema } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-schema';
import { useGetMemberShiftPositionCharges } from '@/shared/api/queries';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';
import { SHIFT_TYPE_OPTIONS } from '@/shared/constants';
import { processSingleShiftChargeData } from '@/shared/utils/process-charges-data';
import { useWeeklyScheduleData } from '@/store';
import type { SelectOption } from '@/types';
import { formatDateToUTC, generateStartDate } from '@/utils/format-date';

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

export function ShiftTypeStep() {
  const {
    control,
    formState: { errors },
    watch,
    setValue,
  } = useFormContext<SingleShiftSchema>();

  const { data: outlet } = useGetCurrentOutletDetails();
  const { addShiftData } = useWeeklyScheduleData();

  const { mutate: handleRequestMemberShiftPositionCharges } =
    useGetMemberShiftPositionCharges();

  const schedule = watch().schedules?.[0];
  const positionId =
    watch().schedules?.[0]?.staffing_positions?.[0]?.position_id;

  const handleRequestCharges = (shiftType: string) => {
    const startTime = generateStartDate(
      new Date(addShiftData?.date as string),
      schedule.start_time,
    );

    handleRequestMemberShiftPositionCharges(
      {
        payload: {
          member_id: addShiftData?.memberId as number,
          outlet_timezone: outlet?.timezone as string,
          position_ids: [+positionId],
          shift_start_time: formatDateToUTC(startTime, outlet?.timezone),
          shift_type: shiftType,
        },
      },
      {
        onSuccess: (data) => {
          const processedSingleShiftChargeData =
            processSingleShiftChargeData(data);

          setValue(
            'schedules.0.staffing_positions.0.processedChargeData',
            processedSingleShiftChargeData,
          );
        },
      },
    );
  };

  return (
    <StaffingRequestCard>
      <Select
        name="shift_type"
        control={control}
        placeholder="Select shift type"
        options={SHIFT_TYPE_OPTIONS}
        label="Shift type"
        error={errors.shift_type as FieldError}
        className="py-[11px]"
        formatOptionLabel={formatOptionLabel}
        onChange={(shiftType) => handleRequestCharges(shiftType as string)}
      />
    </StaffingRequestCard>
  );
}
