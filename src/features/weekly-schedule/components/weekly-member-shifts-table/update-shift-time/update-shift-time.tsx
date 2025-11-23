import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import type { IMemberScheduleEntry } from '@/api/clients/dto/shifts-dto';
import { WarningAlert } from '@/components/ui/alert/warning-alert';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/form';
import { TimePicker } from '@/components/ui/time-picker/time-picker';
import { useUpdateShiftTime } from '@/features/weekly-schedule/api/mutations';
import { createUpdateShiftTimeSchema } from '@/features/weekly-schedule/components/weekly-member-shifts-table/update-shift-time/schema';
import { transformScheduleEntriesToOutletTimezone } from '@/features/weekly-schedule/utils/transform-schedule-entries';
import { useGetShiftSettings } from '@/shared/api/queries';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { ShiftDurationInfo } from '@/shared/components/staffing-request/shift-duration-info';
import { UnavailableTimeSlotInfo } from '@/shared/components/staffing-request/unavailable-time-slot-info';
import { checkIsOvernightShift } from '@/shared/utils';
import {
  checkIsMaximumShiftDurationValid,
  checkIsShiftDurationValid,
  getShiftDurationInMinutes,
} from '@/shared/utils/check-shift-duration';
import type { MemberTimeEntry } from '@/store/weekly-schedule/initial-state';
import {
  formatDateToUTC,
  formatISOString,
  generateEndDate,
  generateStartDate,
} from '@/utils/format-date';
import { checkIsTimeRangeValid } from '@/utils/format-time';

type UpdateShiftTimeProps = {
  handleCloseUpdateShiftModal: VoidFunction;
  selectedShiftId: number;
  selectedShiftStartTime: string;
  selectedShiftEndTime: string;
  selectedMemberUnavailableSlots: MemberTimeEntry[];
  allMemberEntries: IMemberScheduleEntry[];
  selectedDate: string;
};

export function UpdateShiftTime({
  handleCloseUpdateShiftModal,
  selectedShiftId,
  selectedShiftStartTime,
  selectedShiftEndTime,
  selectedMemberUnavailableSlots,
  allMemberEntries,
  selectedDate,
}: UpdateShiftTimeProps) {
  const { data: outlet } = useGetCurrentOutletDetails();
  const { data: shiftSettings } = useGetShiftSettings();

  const { mutate: handleUpdateShiftTime, isPending: isUpdatingShiftTime } =
    useUpdateShiftTime();

  const initialStartTime = selectedShiftStartTime
    ? formatISOString({
        date: selectedShiftStartTime,
        formatOption: 'h:mm a',
        timezone: outlet?.timezone,
      })
    : '';

  const initialEndTime = selectedShiftEndTime
    ? formatISOString({
        date: selectedShiftEndTime,
        formatOption: 'h:mm a',
        timezone: outlet?.timezone,
      })
    : '';

  const currentClientEntriesDatesInOutletTimezone =
    transformScheduleEntriesToOutletTimezone(
      allMemberEntries,
      outlet?.timezone,
    );

  const filteredUnavailableSlots: MemberTimeEntry[] =
    selectedMemberUnavailableSlots.reduce<MemberTimeEntry[]>((acc, slot) => {
      const formattedStartTime = formatISOString({
        date: slot.startTime,
        formatOption: 'h:mm a',
        timezone: outlet?.timezone,
      });
      const formattedEndTime = formatISOString({
        date: slot.endTime,
        formatOption: 'h:mm a',
        timezone: outlet?.timezone,
      });

      if (
        formattedStartTime === initialStartTime &&
        formattedEndTime === initialEndTime
      ) {
        return acc;
      }

      return [
        ...acc,
        {
          ...slot,
          startTime: formattedStartTime,
          endTime: formattedEndTime,
        },
      ];
    }, []);

  const {
    handleSubmit,
    register,
    formState: { errors, dirtyFields },
    control,
    watch,
    trigger,
  } = useForm({
    defaultValues: {
      comment: '',
      start_time: initialStartTime,
      end_time: initialEndTime,
    },
    resolver: zodResolver(
      createUpdateShiftTimeSchema(
        filteredUnavailableSlots,
        outlet?.max_shift_length_in_minutes ||
          shiftSettings?.max_shift_length_in_minutes ||
          0,
      ),
    ),
    mode: 'onChange',
  });

  const formStartTime = watch('start_time');
  const formEndTime = watch('end_time');

  const handleFormSubmit = (data: {
    comment: string;
    start_time: string;
    end_time: string;
  }) => {
    const startTime = generateStartDate(
      new Date(selectedDate),
      data.start_time,
    );

    const endTime = generateEndDate({
      startTime: data.start_time,
      startDate: new Date(selectedDate),
      endTime: data.end_time,
    });

    handleUpdateShiftTime(
      [
        {
          shift_id: selectedShiftId,
          comment: data.comment,
          start_time: formatDateToUTC(startTime, outlet?.timezone),
          end_time: formatDateToUTC(endTime, outlet?.timezone),
        },
      ],
      {
        onSuccess: handleCloseUpdateShiftModal,
      },
    );
  };

  const handleStartTimeChange = () => {
    trigger('start_time');

    if (formEndTime) {
      trigger('end_time');
    }
  };

  const handleEndTimeChange = () => {
    trigger('end_time');

    if (formStartTime) {
      trigger('start_time');
    }
  };

  const isOvernightShift = checkIsOvernightShift(
    formStartTime,
    new Date(selectedShiftStartTime),
    formEndTime,
  );

  const isTimeRangeValid = checkIsTimeRangeValid(
    formStartTime,
    formEndTime,
    filteredUnavailableSlots,
  );

  const selectedShiftDurationInMinutes = getShiftDurationInMinutes(
    formStartTime,
    formEndTime,
    new Date(selectedShiftStartTime),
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

  const shiftTimeErrors = errors?.end_time || errors?.start_time;

  const isStartOrEndTimeChanged =
    !!dirtyFields?.start_time || !!dirtyFields?.end_time;

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="space-y-4">
        <TimePicker
          error={errors?.start_time}
          name="start_time"
          control={control}
          labelText="Start time"
          placeholder="Select start time"
          timeInterval={30}
          unavailableTimeSlots={filteredUnavailableSlots}
          allEntries={currentClientEntriesDatesInOutletTimezone}
          currentDate={selectedDate}
          isStartTimePicker={true}
          onChange={handleStartTimeChange}
        />
        <TimePicker
          error={errors?.end_time}
          name="end_time"
          control={control}
          labelText="End time"
          placeholder="Select end time"
          timeInterval={30}
          unavailableTimeSlots={filteredUnavailableSlots}
          allEntries={currentClientEntriesDatesInOutletTimezone}
          currentDate={selectedDate}
          isStartTimePicker={false}
          onChange={handleEndTimeChange}
        />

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

        <Textarea
          className="min-h-[90px] w-full"
          placeholder="Enter comment"
          label="Update shift time reason"
          registration={register('comment')}
          error={errors?.comment}
        />
      </div>

      <div className="flex justify-end gap-x-3 mt-4">
        <Button
          isLoading={isUpdatingShiftTime}
          disabled={isUpdatingShiftTime || !isStartOrEndTimeChanged}
          type="submit"
        >
          Update time
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleCloseUpdateShiftModal}
        >
          Close
        </Button>
      </div>
    </form>
  );
}
