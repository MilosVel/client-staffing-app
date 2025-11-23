import { Label } from '@radix-ui/react-label';
import { Plus, X } from 'lucide-react';
import { Fragment, useState } from 'react';
import {
  type FieldArrayWithId,
  type FieldError,
  Controller,
  useFieldArray,
  useFormContext,
  useWatch,
} from 'react-hook-form';

import { ErrorAlert } from '@/components/ui/alert/error-alert';
import { InfoAlert } from '@/components/ui/alert/info-alert';
import { WarningAlert } from '@/components/ui/alert/warning-alert';
import { Button } from '@/components/ui/button';
import {
  MultipleDaysDatePicker,
  RepeatWeekDayPicker,
  SingleDatePicker,
} from '@/components/ui/date-picker';
import { ConfirmationDialog } from '@/components/ui/dialog';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Input } from '@/components/ui/form';
import { ErrorMessage } from '@/components/ui/form/error-message';
import { Switch } from '@/components/ui/switch/switch';
import { TimePicker } from '@/components/ui/time-picker/time-picker';
import { StaffingPositions } from '@/features/staffing-request/components/schedule/modal/staffing-positions';
import { SelectedPosition } from '@/features/staffing-request/components/schedule/selected-position';
import { DEFAULT_POSITION } from '@/features/staffing-request/config';
import type { Schedule, Schedules } from '@/features/staffing-request/schema';
import { findRepeatingDays } from '@/features/staffing-request/utils/find-repeating-days';
import { useDisclosure } from '@/hooks';
import {
  useGetOutletsPositions,
  useGetShiftSettings,
} from '@/shared/api/queries';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { ShiftDurationInfo } from '@/shared/components/staffing-request/shift-duration-info';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';
import { BREAK_TYPE, SHIFT_TYPE } from '@/shared/constants';
import { checkIsOvernightShift, formatBreakOption } from '@/shared/utils';
import {
  checkIsMaximumShiftDurationValid,
  checkIsShiftDurationValid,
  getShiftDurationInMinutes,
} from '@/shared/utils/check-shift-duration';
import { getUniqueDatesInRange } from '@/utils/format-date';

type ScheduleItemProps = {
  isMultipleSchedulesAdded: boolean;
  schedule: Schedule;
  scheduleIndex: number;
  handleRemoveSchedule: (scheduleIndex: number) => void;
};

export function ScheduleItem({
  isMultipleSchedulesAdded,
  schedule,
  scheduleIndex,
  handleRemoveSchedule,
}: ScheduleItemProps) {
  const [currentPosition, setCurrentPosition] = useState(DEFAULT_POSITION);
  const [isEditingPosition, setIsEditingPosition] = useState(false);

  const {
    register,
    control,
    clearErrors,
    formState: { errors },
    setValue,
    trigger,
    watch,
  } = useFormContext<Schedules>();

  const {
    fields: positionFields,
    append: appendPosition,
    update: updatePosition,
    remove: removePosition,
  } = useFieldArray({
    control,
    name: `schedules.${scheduleIndex}.staffing_positions`,
  });

  const watchedPositions = useWatch({
    control,
    name: `schedules.${scheduleIndex}.staffing_positions`,
  });

  const { toggle: toggleAddPositionModal, isOpen: isAddPositionModalOpen } =
    useDisclosure();
  const { toggle: toggleEditPositionModal, isOpen: isEditPositionsModalOpen } =
    useDisclosure();
  const {
    isOpen: isDeleteScheduleModalOpen,
    toggle: toggleDeleteScheduleModal,
  } = useDisclosure();

  const { data: outletsPositions = [], isLoading: isLoadingOutletPositions } =
    useGetOutletsPositions();
  const { data: outlet } = useGetCurrentOutletDetails();
  const { data: shiftSettings } = useGetShiftSettings();

  const positionsList = outletsPositions.map(
    (positionItem) => positionItem.position,
  );

  const handleOpenAddPostionModal = () => {
    setCurrentPosition(DEFAULT_POSITION);
    setIsEditingPosition(false);
    toggleAddPositionModal();
  };

  const handleRemovePositionsMembers = () => {
    if (positionFields.length) {
      const newPositionFields = positionFields.map((item) => {
        return {
          ...item,
          selected_staff_details: [],
        };
      });

      setValue(
        `schedules.${scheduleIndex}.staffing_positions`,
        newPositionFields,
      );
    }
  };

  const handleStartTimeChange = () => {
    handleRemovePositionsMembers();

    trigger(`schedules.${scheduleIndex}.start_time`);

    if (schedule.end_time) {
      trigger(`schedules.${scheduleIndex}.end_time`);
    }
  };

  const handleEndTimeChange = () => {
    handleRemovePositionsMembers();

    trigger(`schedules.${scheduleIndex}.end_time`);

    if (schedule.start_time) {
      trigger(`schedules.${scheduleIndex}.start_time`);
    }
  };

  const handleEditPositionModal =
    (
      position: FieldArrayWithId<
        {
          schedules: Schedule[];
        },
        `schedules.${number}.staffing_positions`,
        'id'
      >,
    ) =>
    () => {
      setCurrentPosition(position);
      setIsEditingPosition(true);
      toggleEditPositionModal();
    };

  const handleRemovePosition = (positionIndex: number) => () => {
    removePosition(positionIndex);
  };

  const handleOpenChangePositionModal = () => {
    clearErrors();

    if (isEditingPosition) {
      return toggleEditPositionModal();
    }

    toggleAddPositionModal();
  };

  const startDate = (
    schedule.is_repeating ? schedule.start_date : schedule.dates[0]
  ) as Date;
  const repeatEndDate = schedule.repeat_end_date as Date;

  const isOvernightShift = checkIsOvernightShift(
    schedule.start_time,
    startDate,
    schedule.end_time,
  );

  const uniqueDaysInDateRange = getUniqueDatesInRange(startDate, repeatEndDate);

  const currentScheduleErrors = errors?.schedules?.[scheduleIndex];

  const selectedShiftDurationInMinutes = getShiftDurationInMinutes(
    schedule.start_time,
    schedule.end_time,
    new Date(startDate),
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
    positionsList.length === positionFields.length ||
    !schedule.start_time ||
    !schedule.end_time ||
    !shiftType ||
    (!schedule.is_repeating && schedule.dates.length === 0) ||
    (schedule.is_repeating &&
      (!startDate || schedule.repeat_days.length === 0)) ||
    !!currentScheduleErrors?.end_time?.message ||
    !!currentScheduleErrors?.start_time?.message ||
    !isMaximumShiftDurationValid;

  const renderedSelectedPositions = positionFields.map(
    (position, positionIndex) => {
      const liveUpdatedPosition = watchedPositions?.[positionIndex];
      const currentPosition = liveUpdatedPosition
        ? { ...position, ...liveUpdatedPosition }
        : position;

      return (
        <SelectedPosition
          key={position.position_id}
          position={currentPosition}
          positionIndex={positionIndex}
          handleEditPositionModal={handleEditPositionModal}
          handleRemovePosition={handleRemovePosition}
          isEditPositionDisabled={isAddEditPositionButtonDisabled}
        />
      );
    },
  );

  const isCustomMemberSelected = positionFields.some(
    (item) => item.selected_staff_details.length > 0,
  );

  return (
    <Fragment>
      <div className="mb-3 flex items-center justify-end space-x-2">
        <Controller
          control={control}
          name={`schedules.${scheduleIndex}.is_repeating`}
          render={({ field }) => (
            <div className="flex items-center gap-x-2">
              <Label htmlFor={`schedules.${scheduleIndex}.is_repeating`}>
                Recurring schedule
              </Label>
              <Switch
                id={`schedules.${scheduleIndex}.is_repeating`}
                checked={field.value}
                onCheckedChange={(checked) => {
                  field.onChange(checked);
                  clearErrors();
                }}
                className="ml-auto block"
              />
            </div>
          )}
        />
      </div>

      <StaffingRequestCard>
        <div className="flex justify-between">
          <p className="font-lexend">Date & Time</p>
          {isMultipleSchedulesAdded && (
            <ConfirmationDialog
              isOpen={isDeleteScheduleModalOpen}
              onOpenChange={toggleDeleteScheduleModal}
              icon="danger"
              title="Delete schedule"
              body={`Are you sure you want to delete ${schedule.name || 'this'} staffing schedule?`}
              triggerButton={
                <Button type="button" variant="ghost" className="h-auto p-0">
                  <X
                    strokeWidth={1.5}
                    className="size-5 text-muted-foreground"
                  />
                </Button>
              }
              confirmButton={
                <Button
                  type="button"
                  variant="destructive"
                  onClick={() => handleRemoveSchedule(scheduleIndex)}
                >
                  Delete schedule
                </Button>
              }
            />
          )}
        </div>

        <Input
          registration={register(`schedules.${scheduleIndex}.name`)}
          placeholder="Enter schedule name"
          className="py-[22px]"
          label="Schedule name (optional)"
        />

        {schedule.is_repeating ? (
          <>
            <div className="grid grid-cols-2 gap-x-3">
              <Controller
                control={control}
                name={`schedules.${scheduleIndex}.start_date`}
                render={({ field }) => (
                  <SingleDatePicker
                    placeholder="Select start date"
                    label="Start date"
                    minDate={new Date()}
                    maxDate={repeatEndDate}
                    initialDate={field.value as Date}
                    error={currentScheduleErrors?.start_date}
                    onSubmitDate={(date) => {
                      const newRepeatingDays = findRepeatingDays({
                        dateFrom: date,
                        dateTo: repeatEndDate,
                        selectedDays: schedule.repeat_days,
                      });

                      field.onChange(date);

                      setValue(
                        `schedules.${scheduleIndex}.repeat_days`,
                        newRepeatingDays.map((item) => item),
                      );
                      handleRemovePositionsMembers();
                    }}
                    onClearDate={() => {
                      field.onChange(undefined);
                    }}
                  />
                )}
              />

              <Controller
                control={control}
                name={`schedules.${scheduleIndex}.repeat_end_date`}
                render={({ field }) => (
                  <SingleDatePicker
                    placeholder="Select end date"
                    label="End date"
                    minDate={startDate || new Date()}
                    initialDate={field.value as Date}
                    error={currentScheduleErrors?.repeat_end_date}
                    onSubmitDate={(date) => {
                      const newRepeatingDays = findRepeatingDays({
                        dateFrom: startDate,
                        dateTo: date,
                        selectedDays: schedule.repeat_days,
                      });

                      field.onChange(date);

                      setValue(
                        `schedules.${scheduleIndex}.repeat_days`,
                        newRepeatingDays,
                      );
                      handleRemovePositionsMembers();
                    }}
                    onClearDate={() => {
                      field.onChange(undefined);
                    }}
                  />
                )}
              />
            </div>

            <Controller
              control={control}
              name={`schedules.${scheduleIndex}.repeat_days`}
              render={({ field }) => (
                <RepeatWeekDayPicker
                  selectedDays={field.value}
                  onDaySelect={(day) => {
                    if (schedule.repeat_days.includes(day)) {
                      return field.onChange(
                        schedule.repeat_days.filter((value) => value !== day),
                      );
                    }
                    field.onChange([...field.value, day]);
                    handleRemovePositionsMembers();
                  }}
                  placeholder="Shift days"
                  uniqueDaysInDateRange={uniqueDaysInDateRange}
                  error={currentScheduleErrors?.repeat_days?.message}
                />
              )}
            />
          </>
        ) : (
          <div className="grid grid-cols-1">
            <Controller
              control={control}
              name={`schedules.${scheduleIndex}.dates`}
              render={({ field }) => (
                <MultipleDaysDatePicker
                  placeholder="Select date(s)"
                  label="Shift date(s)"
                  initialDates={field.value}
                  minDate={new Date()}
                  error={currentScheduleErrors?.dates as FieldError}
                  onSubmitDate={(date) => {
                    field.onChange(date);
                    handleRemovePositionsMembers();
                  }}
                  onClearDate={() => {
                    field.onChange([]);
                  }}
                />
              )}
            />
          </div>
        )}

        <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
          <TimePicker
            error={currentScheduleErrors?.start_time}
            name={`schedules.${scheduleIndex}.start_time`}
            control={control}
            labelText="Start time"
            placeholder="Select start time"
            timeInterval={30}
            onChange={handleStartTimeChange}
          />

          <TimePicker
            error={currentScheduleErrors?.end_time}
            name={`schedules.${scheduleIndex}.end_time`}
            control={control}
            labelText="End time"
            placeholder="Select end time"
            timeInterval={30}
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

        {isOvernightShift && isMaximumShiftDurationValid && (
          <WarningAlert content={<p>You have an overnight shift!</p>} />
        )}
        {!isShiftDurationValid && !shiftTimeErrors && (
          <ShiftDurationInfo
            minLength={minimumShiftDuration}
            maxLength={maximumShiftDuration}
            selectedMinutes={selectedShiftDurationInMinutes}
          />
        )}

        <div className="mt-4">
          <p className="font-lexend">Positions</p>

          {!isLoadingOutletPositions && positionsList.length === 0 && (
            <ErrorAlert
              content={<p>There are no positions available for this outlet</p>}
            />
          )}

          {isCustomMemberSelected && (
            <InfoAlert
              content={
                <div>
                  <p className="font-lexend text-secondary-foreground">
                    Custom Staff Choice will be removed after change of dates
                    and shift period!
                  </p>
                  <p className="font-lexend text-secondary-foreground">
                    You shall have to repeat selection of custom staff in case
                    of Dates, Period of Schedule change for selected position.
                  </p>
                </div>
              }
            />
          )}

          <div>{renderedSelectedPositions}</div>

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

          <ErrorMessage
            message={currentScheduleErrors?.staffing_positions?.message}
          />
        </div>
      </StaffingRequestCard>

      <CommonDialog
        title="Staffing position"
        isOpen={
          isEditingPosition ? isEditPositionsModalOpen : isAddPositionModalOpen
        }
        onOpenChange={handleOpenChangePositionModal}
        disableOutsideClick
        className="max-w-4xl"
        content={
          <StaffingPositions
            currentPosition={currentPosition}
            positionsList={positionsList}
            positionFields={positionFields}
            handleSetCurrentPosition={setCurrentPosition}
            handleClosePositionModal={
              isEditingPosition
                ? toggleEditPositionModal
                : toggleAddPositionModal
            }
            handleAddPosition={appendPosition}
            handleUpdatePosition={updatePosition}
            isEditing={isEditingPosition}
            schedule={schedule}
            scheduleIndex={scheduleIndex}
          />
        }
      />
    </Fragment>
  );
}
