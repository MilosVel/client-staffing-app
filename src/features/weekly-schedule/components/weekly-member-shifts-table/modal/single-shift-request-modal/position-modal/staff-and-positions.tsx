import { DollarSign } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { useFormContext } from 'react-hook-form';

import type { IWeeklyPosition } from '@/api/clients/dto/shifts-dto';
import { Input } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { Skeleton } from '@/components/ui/skeleton';
import type {
  SingleShiftSchedule,
  SingleShiftSchedules,
  SingleShiftStaffingPosition,
} from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-schema';
import { useGetMemberShiftPositionCharges } from '@/shared/api/queries';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { ChargeDetails } from '@/shared/components/staffing-request/charges-details';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';
import { processSingleShiftChargeData } from '@/shared/utils/process-charges-data';
import { usePermissionsData, useWeeklyScheduleData } from '@/store';
import { createSelectOption } from '@/utils/common';
import { formatDateToUTC, generateStartDate } from '@/utils/format-date';

type StaffAndPositionsProps = {
  isEditing: boolean;
  currentPosition: SingleShiftStaffingPosition;
  positionIndex: number;
  scheduleIndex: number;
  positionsList: IWeeklyPosition[];
  handleSetCurrentPosition: React.Dispatch<
    React.SetStateAction<SingleShiftStaffingPosition>
  >;
  selectedPositionIds: Set<string>;
  schedule: SingleShiftSchedule;
};

export function StaffAndPositions({
  isEditing,
  currentPosition,
  positionIndex,
  scheduleIndex,
  positionsList,
  handleSetCurrentPosition,
  selectedPositionIds,
  schedule,
}: StaffAndPositionsProps) {
  const {
    clearErrors,
    formState: { errors },
    watch,
  } = useFormContext<SingleShiftSchedules>();

  const { data: outlet } = useGetCurrentOutletDetails();
  const { addShiftData } = useWeeklyScheduleData();
  const { permissions } = usePermissionsData();

  const {
    data: memberShiftPositionCharges,
    mutate: handleRequestMemberShiftPositionCharges,
    isPending: isRequestingMemberShiftCharges,
  } = useGetMemberShiftPositionCharges();

  const processedSingleShiftCharges = useMemo(() => {
    return processSingleShiftChargeData(memberShiftPositionCharges);
  }, [memberShiftPositionCharges]);

  const shiftType = watch('shift_type');

  const handleRequestCharges = (positionId: number) => {
    const startTime = generateStartDate(
      new Date(addShiftData?.date as string),
      schedule.start_time,
    );

    handleRequestMemberShiftPositionCharges({
      payload: {
        member_id: addShiftData?.memberId as number,
        outlet_timezone: outlet?.timezone as string,
        position_ids: [positionId],
        shift_start_time: formatDateToUTC(startTime, outlet?.timezone),
        shift_type: shiftType,
      },
    });
  };

  useEffect(() => {
    if (currentPosition.position_id) {
      if (permissions?.shift?.member_prices?.read) {
        handleRequestCharges(+currentPosition.position_id);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPosition.position_id]);

  useEffect(() => {
    if (processedSingleShiftCharges.currentHourlyRate) {
      handleSetCurrentPosition((prev) => ({
        ...prev,
        processedChargeData: processedSingleShiftCharges,
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [processedSingleShiftCharges]);

  const positionsToSelect = isEditing
    ? positionsList
    : positionsList.filter(
        (position) => !selectedPositionIds.has(String(position?.position_id)),
      );

  const positionsOptions = useMemo(() => {
    return createSelectOption(positionsToSelect, (position) => ({
      label: position.position.name,
      value: String(position.position_id),
    }));
  }, [positionsToSelect]);

  const currentPositionErrors =
    errors.schedules?.[scheduleIndex]?.staffing_positions?.[positionIndex];

  const handlePositionChange = (option: string | string[]) => {
    const selectedValue = option as string;

    const selectedPosition = positionsOptions.find(
      (position) => position.value === selectedValue,
    )?.label;

    clearErrors(
      `schedules.${scheduleIndex}.staffing_positions.${positionIndex}.position_id`,
    );

    handleSetCurrentPosition((prev) => ({
      ...prev,
      position_id: selectedValue,
      position_name: selectedPosition as string,
      selected_staff_details: [],
    }));
  };

  return (
    <StaffingRequestCard>
      <p className="pb-3 font-lexend">Shift position</p>
      <div className="grid md:grid-cols-4 gap-3">
        <div className="col-span-2">
          <Select
            label="Staffing position"
            placeholder="Select position"
            isClearable={false}
            valueId={currentPosition?.position_id}
            error={currentPositionErrors?.position_id}
            options={positionsOptions}
            onChange={handlePositionChange}
            className="py-[11px]"
          />
        </div>

        {isRequestingMemberShiftCharges && (
          <div className="col-span-2 flex flex-col gap-y-1">
            <Skeleton className="h-[18px] w-full" />
            <Skeleton className="h-[48px] w-full" />
          </div>
        )}

        {processedSingleShiftCharges.currentHourlyRate && (
          <div className="col-span-2">
            <Input
              id="hourly-charge"
              label="Hourly charge"
              type="text"
              value={Number(
                processedSingleShiftCharges.currentHourlyRate,
              ).toFixed(2)}
              disabled
              placeholder="Enter hourly charge"
              className="h-auto py-[12px]"
              startIcon={<DollarSign strokeWidth={1.5} className="size-4" />}
              onChange={(event) => {
                handleSetCurrentPosition((prev) => ({
                  ...prev,
                  hourly_charge: event.target.value,
                }));
              }}
            />
          </div>
        )}
      </div>
      {!!processedSingleShiftCharges?.descriptions?.length && (
        <ChargeDetails
          layoutType="alert"
          chargeData={processedSingleShiftCharges}
        />
      )}
    </StaffingRequestCard>
  );
}
