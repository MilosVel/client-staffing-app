import { DollarSign } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { useFormContext } from 'react-hook-form';

import type { IPosition } from '@/api/clients/dto/base-dto';
import { Input } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Spinner } from '@/components/ui/spinner';
import {
  useGetCustomChoiceMembers,
  useGetOpenShiftCharges,
} from '@/features/staffing-request/api/queries';
import { CustomChoiceTable } from '@/features/staffing-request/components/schedule/modal/custom-choice-table/custom-choice-table';
import type {
  Schedule,
  Schedules,
  StaffingPosition,
} from '@/features/staffing-request/schema';
import { createShiftChargesPayload } from '@/features/staffing-request/utils/create-shift-charges-payload';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { ChargeDetails } from '@/shared/components/staffing-request/charges-details';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';
import { processChargeData } from '@/shared/utils/process-charges-data';
import { usePermissionsData } from '@/store';
import { createSelectOption } from '@/utils/common';

type StaffAndPositionsProps = {
  isEditing: boolean;
  currentPosition: StaffingPosition;
  positionIndex: number;
  scheduleIndex: number;
  positionsList: IPosition[];
  handleSetCurrentPosition: React.Dispatch<
    React.SetStateAction<StaffingPosition>
  >;
  selectedPositionIds: Set<string>;
  schedule: Schedule;
};

export function StaffAndPositions({
  isEditing,
  currentPosition,
  positionIndex,
  scheduleIndex,
  positionsList,
  handleSetCurrentPosition,
  schedule,
  selectedPositionIds,
}: StaffAndPositionsProps) {
  const { permissions } = usePermissionsData();

  const {
    clearErrors,
    formState: { errors },
    watch,
  } = useFormContext<Schedules>();

  const selectedSchedule = watch().schedules?.[scheduleIndex];
  const selectedShiftType = watch().shift_type;

  const { data: outlet } = useGetCurrentOutletDetails();

  const {
    mutate: handleGetCustomChoiceMembers,
    isPending: isFetchingCustomChoiceMembers,
    data: customChoiceMembersList = [],
  } = useGetCustomChoiceMembers();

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

  const staffNumberOptions = useMemo(() => {
    return createSelectOption(
      [...Array(50).keys()].map((i) => i + 1),
      (staff) => ({
        label: String(staff),
        value: String(staff),
      }),
    );
  }, []);

  const currentPositionErrors =
    errors.schedules?.[scheduleIndex]?.staffing_positions?.[positionIndex];

  const currentPositionStaffIds = currentPosition.selected_staff_details.map(
    (staff) => staff.id,
  );

  const selectedScheduleStaffIds = useMemo(() => {
    if (!selectedSchedule?.staffing_positions?.length) return new Set<number>();

    return selectedSchedule.staffing_positions.reduce(
      (staffIds, position, index) => {
        if (isEditing && index === positionIndex) {
          return staffIds;
        }

        position.selected_staff_details.forEach((staff) => {
          staffIds.add(staff.id);
        });
        return staffIds;
      },
      new Set<number>(),
    );
  }, [selectedSchedule?.staffing_positions, isEditing, positionIndex]);

  const availableCustomChoiceList = customChoiceMembersList.filter(
    (choice) => !selectedScheduleStaffIds.has(choice.id),
  );

  const handleRequestCustomChoiceMembers = (positionId: number) => {
    const payload = createShiftChargesPayload(
      schedule,
      outlet?.timezone as string,
    );
    handleGetCustomChoiceMembers({
      positionId,
      shiftType: selectedShiftType,
      payload,
    });
  };

  const handleRequestOpenShiftCharges = (positionId: number) => {
    const payload = createShiftChargesPayload(
      schedule,
      outlet?.timezone as string,
    );
    handleGetOpenShiftCharges({
      positionId,
      shiftType: selectedShiftType,
      payload,
    });
  };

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

  useEffect(() => {
    if (currentPosition?.position_id) {
      if (permissions?.shift?.member_prices?.read) {
        handleRequestCustomChoiceMembers(+currentPosition.position_id);
      }

      if (permissions?.outlet?.open_shift_charges?.read) {
        handleRequestOpenShiftCharges(+currentPosition.position_id);
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPosition?.position_id]);

  useEffect(() => {
    if (openShiftCharges?.currentHourlyRate) {
      handleSetCurrentPosition((prev) => ({
        ...prev,
        openShiftProcessedChargeData: openShiftCharges,
      }));
    }
  }, [openShiftCharges, handleSetCurrentPosition]);

  return (
    <>
      {isFetchingCustomChoiceMembers && <Spinner fullScreen />}
      <StaffingRequestCard>
        <Select
          label="Staffing position"
          placeholder="Select position"
          isClearable={false}
          isDisabled={isEditing}
          valueId={currentPosition?.position_id}
          error={currentPositionErrors?.position_id}
          options={positionsOptions}
          onChange={handlePositionChange}
          className="py-[11px]"
        />
      </StaffingRequestCard>

      <StaffingRequestCard>
        <p className="pb-3 font-lexend">
          Open Shifts - Choose number of staff for our custom selection
        </p>
        <div className="grid md:grid-cols-4 gap-3">
          <div className="col-span-2">
            <Select
              label="Staff number"
              placeholder="Select staff number"
              isClearable
              valueId={currentPosition?.open_shift_staff_number}
              options={staffNumberOptions}
              onChange={(option) => {
                handleSetCurrentPosition((prev) => ({
                  ...prev,
                  open_shift_staff_number: option as string,
                }));
              }}
              className="py-[11px]"
              onClear={() => {
                handleSetCurrentPosition((prev) => ({
                  ...prev,
                  open_shift_staff_number: '0',
                }));
              }}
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
                id="hourly-charge"
                label="Hourly charge"
                type="text"
                value={Number(openShiftCharges.currentHourlyRate || '').toFixed(
                  2,
                )}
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
        <ChargeDetails layoutType="alert" chargeData={openShiftCharges} />
      </StaffingRequestCard>

      {!!availableCustomChoiceList?.length && (
        <StaffingRequestCard className="p-0">
          <p className="px-4 py-4 pb-2 font-lexend">
            Available Staff - Choose staff from custom selection
          </p>
          <div className="mt-3">
            <CustomChoiceTable
              data={availableCustomChoiceList}
              isLoading={isFetchingCustomChoiceMembers}
              selected_staff={currentPositionStaffIds}
              handleSelectStaff={handleSetCurrentPosition}
            />
          </div>
        </StaffingRequestCard>
      )}
    </>
  );
}
