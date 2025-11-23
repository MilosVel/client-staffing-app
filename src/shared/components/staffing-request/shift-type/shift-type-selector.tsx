import { type FieldError, useFormContext } from 'react-hook-form';
import type { GroupBase } from 'react-select';

import { Select } from '@/components/ui/form/select';
import { Spinner } from '@/components/ui/spinner';
import {
  useGetMembersSchedulePositionCharges,
  useGetOpenShiftCharges,
} from '@/features/staffing-request/api/queries';
import type {
  Schedule,
  Schedules,
  StaffingPosition,
} from '@/features/staffing-request/schema';
import { createShiftChargesPayload } from '@/features/staffing-request/utils/create-shift-charges-payload';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { SHIFT_TYPE_OPTIONS } from '@/shared/constants';
import { processChargeData } from '@/shared/utils/process-charges-data';
import { usePermissionsData } from '@/store';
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

export function ShiftTypeSelector() {
  const {
    control,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<Schedules>();
  const { permissions } = usePermissionsData();

  const { data: outlet } = useGetCurrentOutletDetails();
  const schedules = watch().schedules;

  const {
    mutateAsync: handleGetOpenShiftChargesAsync,
    isPending: isFetchingOpenShiftCharges,
  } = useGetOpenShiftCharges();

  const {
    mutateAsync: handleGetMembersSchedulePositionChargesAsync,
    isPending: isFetchingMembersSchedulePositionCharges,
  } = useGetMembersSchedulePositionCharges();

  const handleRequestOpenShiftCharges = async (
    shiftType: string,
    schedule: Schedule,
    scheduleIndex: number,
    position: StaffingPosition,
    positionIndex: number,
  ) => {
    const payload = createShiftChargesPayload(
      schedule,
      outlet?.timezone as string,
    );
    const data = await handleGetOpenShiftChargesAsync({
      positionId: +position.position_id,
      shiftType,
      payload,
    });

    const processedChargeData = processChargeData(
      data?.date_charge_map?.charge_by_date_map,
    );

    if (processedChargeData?.currentHourlyRate) {
      setValue(
        `schedules.${scheduleIndex}.staffing_positions.${positionIndex}.openShiftProcessedChargeData`,
        processedChargeData,
        { shouldDirty: true },
      );
    }
  };

  const handleRequestMembersSchedulePositionCharges = async (
    shiftType: string,
    schedule: Schedule,
    scheduleIndex: number,
    schedulePositions: { positionId: string; memberIds: number[] }[],
  ) => {
    const membersPositionsCharges =
      await handleGetMembersSchedulePositionChargesAsync({
        position_ids: schedulePositions.map((p) => +p.positionId),
        member_ids: schedulePositions.flatMap((p) => p.memberIds),

        shift_type: shiftType,
        schedule: createShiftChargesPayload(
          schedule,
          outlet?.timezone as string,
        ),
      });

    schedulePositions.forEach(({ positionId }) => {
      const positionCharges = membersPositionsCharges.find(
        (p) => p.position_id === +positionId,
      );
      if (!positionCharges) return;

      const positionIndex = schedule.staffing_positions.findIndex(
        (p) => p.position_id === positionId,
      );
      if (positionIndex === -1) return;

      schedule.staffing_positions[
        positionIndex
      ]?.selected_staff_details?.forEach((staff, memberIndex) => {
        const memberChargeMap =
          positionCharges.member_charge_by_date_map?.[staff.id];

        const processedChargeData = processChargeData(
          memberChargeMap.charge_by_date_map,
        );

        if (processedChargeData?.currentHourlyRate) {
          setValue(
            `schedules.${scheduleIndex}.staffing_positions.${positionIndex}.selected_staff_details.${memberIndex}.processedChargeData`,
            processedChargeData,
            { shouldDirty: true },
          );
        }
      });
    });
  };

  const chargesUpdate = async (shiftType: string) => {
    setValue('shift_type', shiftType);

    if (!schedules?.length) return;

    const openShiftChargesTasks: Promise<void>[] = [];
    const membersChargesTasks: Promise<void>[] = [];

    schedules.forEach((schedule, scheduleIndex) => {
      if (!schedule?.staffing_positions?.length) return;

      const schedulePositions: { positionId: string; memberIds: number[] }[] =
        [];

      schedule.staffing_positions.forEach((position, positionIndex) => {
        if (!position?.position_id || Number.isNaN(+position.position_id))
          return;
        if (permissions?.outlet?.open_shift_charges?.read) {
          openShiftChargesTasks.push(
            handleRequestOpenShiftCharges(
              shiftType,
              schedule,
              scheduleIndex,
              position,
              positionIndex,
            ),
          );
        }

        schedulePositions.push({
          positionId: position.position_id,
          memberIds: position.selected_staff_details.map((m) => m.id),
        });
      });

      if (permissions?.shift?.member_prices?.read) {
        membersChargesTasks.push(
          handleRequestMembersSchedulePositionCharges(
            shiftType,
            schedule,
            scheduleIndex,
            schedulePositions,
          ),
        );
      }
    });

    await Promise.all([...openShiftChargesTasks, ...membersChargesTasks]);
  };

  const isLoadingCharges =
    isFetchingOpenShiftCharges || isFetchingMembersSchedulePositionCharges;

  return (
    <>
      {isLoadingCharges && <Spinner fullScreen />}
      <Select
        name="shift_type"
        control={control}
        placeholder="Select shift type"
        options={SHIFT_TYPE_OPTIONS}
        label="Shift type"
        error={errors.shift_type as FieldError}
        className="py-[11px]"
        formatOptionLabel={formatOptionLabel}
        onChange={(shiftType) => chargesUpdate(shiftType as string)}
        isDisabled={isLoadingCharges}
      />
    </>
  );
}
