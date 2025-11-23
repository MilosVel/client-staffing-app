import { DollarSign } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { useFormContext } from 'react-hook-form';

import type { IPosition } from '@/api/clients/dto/base-dto';
import { Input } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetOpenShiftCharges } from '@/features/staffing-request/api/queries';
import type {
  OpenShiftSchedule,
  OpenShiftSchedules,
  OpenShiftStaffingPosition,
} from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-schema';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { ChargeDetails } from '@/shared/components/staffing-request/charges-details';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';
import { processChargeData } from '@/shared/utils/process-charges-data';
import { usePermissionsData, useWeeklyScheduleData } from '@/store';
import { createSelectOption } from '@/utils/common';
import {
  formatDateToString,
  formatDateToUTC,
  generateEndDate,
  generateStartDate,
} from '@/utils/format-date';

type OpenShiftStaffAndPositionsProps = {
  isEditing: boolean;
  currentPosition: OpenShiftStaffingPosition;
  positionIndex: number;
  scheduleIndex: number;
  positionsList: IPosition[];
  handleSetCurrentPosition: React.Dispatch<
    React.SetStateAction<OpenShiftStaffingPosition>
  >;
  selectedPositionIds: Set<string>;
  schedule: OpenShiftSchedule;
};

export function OpenShiftStaffAndPositions({
  isEditing,
  currentPosition,
  positionIndex,
  scheduleIndex,
  positionsList,
  handleSetCurrentPosition,
  selectedPositionIds,
  schedule,
}: OpenShiftStaffAndPositionsProps) {
  const { permissions } = usePermissionsData();
  const { data: outlet } = useGetCurrentOutletDetails();
  const { addOpenShiftData } = useWeeklyScheduleData();

  const {
    clearErrors,
    formState: { errors },
    watch,
  } = useFormContext<OpenShiftSchedules>();

  const {
    mutate: handleGetOpenShiftCharges,
    data: openShiftChargesResponse,
    isPending: isRequestingOpenShiftCharges,
  } = useGetOpenShiftCharges();

  const openShiftCharges = useMemo(() => {
    return processChargeData(
      openShiftChargesResponse?.date_charge_map?.charge_by_date_map,
    );
  }, [openShiftChargesResponse?.date_charge_map?.charge_by_date_map]);

  useEffect(() => {
    if (openShiftCharges?.currentHourlyRate) {
      handleSetCurrentPosition((prev) => ({
        ...prev,
        openShiftProcessedChargeData: openShiftCharges,
      }));
    }
  }, [openShiftCharges, handleSetCurrentPosition]);

  const positionsToSelect = isEditing
    ? positionsList
    : positionsList.filter(
        (position) => !selectedPositionIds.has(String(position?.id)),
      );

  const positionsOptions = useMemo(() => {
    return createSelectOption(positionsToSelect, (position) => ({
      label: position.name,
      value: String(position.id),
    }));
  }, [positionsToSelect]);

  const currentPositionErrors =
    errors.schedules?.[scheduleIndex]?.staffing_positions?.[positionIndex];

  const selectedShiftType = watch().shift_type;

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
    }));
  };

  const handleRequestOpenShiftCharges = (positionId: number) => {
    const startTime = generateStartDate(
      new Date(addOpenShiftData?.date as string),
      schedule.start_time,
    );

    const endTime = generateEndDate({
      startTime: schedule.start_time,
      startDate: new Date(addOpenShiftData?.date as string),
      endTime: schedule.end_time,
    });

    handleGetOpenShiftCharges({
      positionId,
      shiftType: selectedShiftType,
      payload: {
        timezone: outlet?.timezone as string,
        start_time: formatDateToUTC(startTime, outlet?.timezone),
        end_time: formatDateToUTC(endTime, outlet?.timezone),
        repeat_start_date: null,
        repeat_end_date: null,
        dates: [
          formatDateToString({
            date: new Date(addOpenShiftData?.date as string),
            timezone: outlet?.timezone,
          }),
        ],
        repeat_days: [],
      },
    });
  };

  useEffect(() => {
    if (currentPosition?.position_id) {
      if (permissions?.outlet?.open_shift_charges?.read) {
        handleRequestOpenShiftCharges(+currentPosition.position_id);
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPosition?.position_id]);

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

        {isRequestingOpenShiftCharges && (
          <div className="col-span-2 flex flex-col gap-y-1">
            <Skeleton className="h-[18px] w-full" />
            <Skeleton className="h-[48px] w-full" />
          </div>
        )}

        {openShiftCharges.currentHourlyRate && (
          <div className="col-span-2">
            <Input
              id="hourly-rate"
              label="Hourly charge"
              type="text"
              value={Number(openShiftCharges.currentHourlyRate || 0).toFixed(2)}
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

      {!!openShiftCharges?.descriptions?.length && (
        <ChargeDetails chargeData={openShiftCharges} />
      )}
    </StaffingRequestCard>
  );
}
