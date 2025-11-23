import type { Schedule } from '@/features/staffing-request/schema';
import {
  formatDateToString,
  formatDateToUTC,
  generateEndDate,
  generateStartDate,
} from '@/utils/format-date';

export function createShiftChargesPayload(
  schedule: Schedule,
  timezone: string,
) {
  const startTime = generateStartDate(
    (schedule.is_repeating ? schedule.start_date : schedule.dates[0]) as Date,
    schedule.start_time,
  );

  const endTime = generateEndDate({
    startTime: schedule.start_time,
    startDate: (schedule.is_repeating
      ? schedule.start_date
      : schedule.dates[0]) as Date,
    endTime: schedule.end_time,
  });

  return {
    timezone: timezone as string,
    start_time: formatDateToUTC(startTime, timezone),
    end_time: formatDateToUTC(endTime, timezone),
    repeat_start_date: schedule.is_repeating
      ? formatDateToString({
          date: startTime,
          timezone,
        })
      : null,
    repeat_end_date: schedule.is_repeating
      ? formatDateToString({
          date: schedule.repeat_end_date as Date,
          timezone,
        })
      : null,
    dates: schedule.is_repeating
      ? null
      : schedule.dates.map((date) => formatDateToString({ date, timezone })),
    repeat_days: schedule.is_repeating ? schedule.repeat_days.toSorted() : [],
  };
}
