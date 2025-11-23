import { Plus } from 'lucide-react';
import { useState } from 'react';
import {
  type FieldArrayWithId,
  useFieldArray,
  useFormContext,
} from 'react-hook-form';

import { InfoAlert } from '@/components/ui/alert/info-alert';
import { WarningAlert } from '@/components/ui/alert/warning-alert';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { ErrorMessage } from '@/components/ui/form/error-message';
import { TimePicker } from '@/components/ui/time-picker/time-picker';
import { DEFAULT_POSITION } from '@/features/staffing-request/config';
import { SingleShiftStaffingPositions } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/position-modal/staffing-positions';
import { SelectedSingleShiftPosition } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/selected-single-shift-position';
import type {
  SingleShiftSchedule,
  SingleShiftSchedules,
} from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-schema';
import { transformScheduleEntriesToOutletTimezone } from '@/features/weekly-schedule/utils/transform-schedule-entries';
import { useDisclosure } from '@/hooks';
import { useGetShiftSettings } from '@/shared/api/queries';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { ShiftDurationInfo } from '@/shared/components/staffing-request/shift-duration-info';
import { UnavailableTimeSlotInfo } from '@/shared/components/staffing-request/unavailable-time-slot-info';
import { BREAK_TYPE, SHIFT_TYPE } from '@/shared/constants';
import { checkIsOvernightShift, formatBreakOption } from '@/shared/utils';
import {
  checkIsMaximumShiftDurationValid,
  checkIsShiftDurationValid,
  getShiftDurationInMinutes,
} from '@/shared/utils/check-shift-duration';
import { useWeeklyScheduleData } from '@/store';
import { formatDateToString } from '@/utils/format-date';
import { checkIsTimeRangeValid } from '@/utils/format-time';

type SingleShiftItemProps = {
  schedule: SingleShiftSchedule;
  scheduleIndex: number;
};

const { selected_staff_details, open_shift_staff_number, ...INITIAL_POSITION } =
  DEFAULT_POSITION;

export function SingleShiftItem({
  schedule,
  scheduleIndex,
}: SingleShiftItemProps) {
  const [currentPosition, setCurrentPosition] = useState(INITIAL_POSITION);
  const [isEditingPosition, setIsEditingPosition] = useState(false);
  const [originalFieldId, setOriginalFieldId] = useState<string | undefined>(
    undefined,
  );

  const {
    control,
    formState: { errors },
    clearErrors,
    trigger,
    watch,
  } = useFormContext<SingleShiftSchedules>();

  const {
    fields: positionFields,
    append: appendPosition,
    update: updatePosition,
    remove: removePosition,
  } = useFieldArray({
    control,
    name: `schedules.${scheduleIndex}.staffing_positions`,
  });

  const { addShiftData } = useWeeklyScheduleData();
  const { data: outlet } = useGetCurrentOutletDetails();
  const { data: shiftSettings } = useGetShiftSettings();

  const { toggle: toggleAddPositionModal, isOpen: isAddPositionModalOpen } =
    useDisclosure();
  const { toggle: toggleEditPositionModal, isOpen: isEditPositionsModalOpen } =
    useDisclosure();

  const originalPositionIndex =
    isEditingPosition && originalFieldId
      ? positionFields.findIndex((field) => field.id === originalFieldId)
      : undefined;

  const handleOpenAddPostionModal = () => {
    setCurrentPosition(INITIAL_POSITION);
    setIsEditingPosition(false);
    setOriginalFieldId(undefined);
    toggleAddPositionModal();
  };

  const handleEditPositionModal =
    (
      position: FieldArrayWithId<
        {
          schedules: SingleShiftSchedule[];
        },
        `schedules.${number}.staffing_positions`,
        'id'
      >,
    ) =>
    () => {
      setCurrentPosition(position);
      setIsEditingPosition(true);
      setOriginalFieldId(position.id);
      toggleEditPositionModal();
    };

  const handleOpenChangePositionModal = () => {
    clearErrors();

    if (isEditingPosition) {
      return toggleEditPositionModal();
    }

    toggleAddPositionModal();
  };

  const handleRemovePosition = (positionIndex: number) => () => {
    removePosition(positionIndex);
  };

  const handleStartTimeChange = () => {
    trigger(`schedules.${scheduleIndex}.start_time`);

    if (schedule.end_time) {
      trigger(`schedules.${scheduleIndex}.end_time`);
    }
  };

  const handleEndTimeChange = () => {
    trigger(`schedules.${scheduleIndex}.end_time`);

    if (schedule.start_time) {
      trigger(`schedules.${scheduleIndex}.start_time`);
    }
  };

  const isOvernightShift = checkIsOvernightShift(
    schedule.start_time,
    new Date(addShiftData?.date as string),
    schedule.end_time,
  );

  const currentScheduleErrors = errors?.schedules?.[scheduleIndex];

  const isTimeRangeValid = checkIsTimeRangeValid(
    schedule.start_time,
    schedule.end_time,
    addShiftData?.entries ?? [],
  );

  const selectedShiftDurationInMinutes = getShiftDurationInMinutes(
    schedule.start_time,
    schedule.end_time,
    new Date(addShiftData?.date as string),
  );

  const minimumShiftDuration =
    outlet?.min_shift_length_in_minutes ||
    shiftSettings?.min_shift_length_in_minutes ||
    0;

  const maximumShiftDuration =
    outlet?.max_shift_length_in_minutes ||
    shiftSettings?.max_shift_length_in_minutes ||
    0;

  const isShiftDurationValid = checkIsShiftDurationValid(
    minimumShiftDuration,
    maximumShiftDuration,
    selectedShiftDurationInMinutes || 0,
  );

  const isMaximumShiftDurationValid = checkIsMaximumShiftDurationValid(
    maximumShiftDuration,
    selectedShiftDurationInMinutes || 0,
  );

  const shiftTimeErrors =
    currentScheduleErrors?.end_time || currentScheduleErrors?.start_time;

  const shiftType = watch('shift_type');
  const breakType =
    shiftType === SHIFT_TYPE.TRAINING
      ? BREAK_TYPE.NO_BREAK
      : outlet?.break_type;

  const breakStr = formatBreakOption({
    breakType: breakType || '',
    breakDurationInMinutes: outlet?.break_duration_in_minutes || 0,
    breakAfterWorkPeriodInMinutes:
      outlet?.break_after_work_period_in_minutes || 0,
  });

  const isAddEditPositionButtonDisabled =
    !schedule.start_time ||
    !schedule.end_time ||
    !shiftType ||
    !!currentScheduleErrors?.end_time?.message ||
    !!currentScheduleErrors?.start_time?.message ||
    !isTimeRangeValid ||
    !isMaximumShiftDurationValid;

  const renderedSelectedPosition = positionFields.map(
    (position, positionIndex) => {
      return (
        <SelectedSingleShiftPosition
          key={position.position_id}
          position={position}
          positionIndex={positionIndex}
          handleEditPositionModal={handleEditPositionModal}
          handleRemovePosition={handleRemovePosition}
          isEditPositionDisabled={isAddEditPositionButtonDisabled}
        />
      );
    },
  );

  const currentClientEntriesDatesInOutletTimezone =
    transformScheduleEntriesToOutletTimezone(
      addShiftData?.allEntries,
      outlet?.timezone,
    );

  return (
    <>
      <div className="space-y-3">
        <div className="flex flex-col gap-y-1">
          <p>Start date</p>
          <p className="cursor-not-allowed rounded-md border bg-muted/10 px-3 py-[11px]">
            {formatDateToString({
              date: new Date(addShiftData?.date as string),
              formatOption: 'MM/dd/yyyy',
            })}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
          <TimePicker
            error={currentScheduleErrors?.start_time}
            name={`schedules.${scheduleIndex}.start_time`}
            control={control}
            labelText="Start time"
            placeholder="Select start time"
            timeInterval={30}
            maxMenuHeight={130}
            unavailableTimeSlots={addShiftData?.entries ?? []}
            allEntries={currentClientEntriesDatesInOutletTimezone}
            currentDate={addShiftData?.date}
            isStartTimePicker={true}
            onChange={handleStartTimeChange}
          />

          <TimePicker
            error={currentScheduleErrors?.end_time}
            name={`schedules.${scheduleIndex}.end_time`}
            control={control}
            labelText="End time"
            placeholder="Select end time"
            timeInterval={30}
            maxMenuHeight={130}
            unavailableTimeSlots={addShiftData?.entries ?? []}
            allEntries={currentClientEntriesDatesInOutletTimezone}
            currentDate={addShiftData?.date}
            isStartTimePicker={false}
            onChange={handleEndTimeChange}
          />
        </div>

        {shiftType && (
          <InfoAlert
            content={
              <div>
                <p>Break: {breakStr}</p>
              </div>
            }
          />
        )}

        {!isTimeRangeValid && <UnavailableTimeSlotInfo />}
        {!isShiftDurationValid && !shiftTimeErrors && (
          <ShiftDurationInfo
            minLength={minimumShiftDuration}
            maxLength={maximumShiftDuration}
            selectedMinutes={selectedShiftDurationInMinutes}
          />
        )}
        {isOvernightShift &&
          isTimeRangeValid &&
          isMaximumShiftDurationValid && (
            <WarningAlert content={<p>You have an overnight shift!</p>} />
          )}
      </div>

      <div className="mt-4">
        <p className="font-lexend">Positions</p>

        <div>
          {positionFields.length > 0 ? (
            renderedSelectedPosition
          ) : (
            <Button
              variant="outline"
              className="my-2 w-fit border-primary bg-transparent py-[20px] font-lexend text-primary hover:text-primary"
              icon={<Plus strokeWidth={1.5} className="size-5" />}
              type="button"
              disabled={isAddEditPositionButtonDisabled}
              onClick={handleOpenAddPostionModal}
            >
              Add position
            </Button>
          )}
        </div>

        <ErrorMessage
          message={currentScheduleErrors?.staffing_positions?.message}
        />
      </div>

      <CommonDialog
        title="Staffing position"
        isOpen={
          isEditingPosition ? isEditPositionsModalOpen : isAddPositionModalOpen
        }
        onOpenChange={handleOpenChangePositionModal}
        lightBackdrop
        disableOutsideClick
        className="max-w-2xl"
        content={
          <SingleShiftStaffingPositions
            currentPosition={currentPosition}
            positionsList={addShiftData?.memberPositions ?? []}
            positionFields={positionFields}
            handleSetCurrentPosition={setCurrentPosition}
            handleClosePositionModal={
              isEditingPosition
                ? toggleEditPositionModal
                : toggleAddPositionModal
            }
            isEditing={isEditingPosition}
            scheduleIndex={scheduleIndex}
            handleAddPosition={appendPosition}
            handleUpdatePosition={updatePosition}
            originalPositionIndex={originalPositionIndex}
            schedule={schedule}
          />
        }
      />
    </>
  );
}
