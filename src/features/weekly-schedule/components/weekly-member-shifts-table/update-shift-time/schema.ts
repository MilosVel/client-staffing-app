import { isAfter, isEqual, parse } from 'date-fns';
import { z } from 'zod';

import { getShiftDurationInMinutes } from '@/shared/utils/check-shift-duration';
import type { MemberTimeEntry } from '@/store/weekly-schedule/initial-state';
import { generateEndDate } from '@/utils/format-date';
import { checkIsTimeRangeValid } from '@/utils/format-time';

export const updateShiftTimeSchema = z
  .object({
    comment: z.string().min(1, 'Comment is required'),
    start_time: z.string().min(1, 'Start time is required'),
    end_time: z.string().min(1, 'End time is required'),
  })
  .refine(
    (data) => {
      const start = parse(data.start_time, 'hh:mm a', new Date());

      const end = generateEndDate({
        startTime: data.start_time,
        endTime: data.end_time,
        startDate: start,
      });

      return !isEqual(start, end);
    },
    {
      path: ['end_time'],
      error: 'Start and end time cannot be the same',
    },
  )
  .refine(
    (data) => {
      const start = parse(data.start_time, 'hh:mm a', new Date());

      const end = generateEndDate({
        startTime: data.start_time,
        endTime: data.end_time,
        startDate: start,
      });

      return isAfter(end, start);
    },
    {
      path: ['end_time'],
      error: 'End time must be greater than start time',
    },
  );

export const createUpdateShiftTimeSchema = (
  unavailableTimeSlots: MemberTimeEntry[],
  maxShiftLengthInMinutes: number,
) => {
  return updateShiftTimeSchema
    .refine((data) => {
      if (!unavailableTimeSlots.length || !data.start_time || !data.end_time)
        return true;

      return checkIsTimeRangeValid(
        data.start_time,
        data.end_time,
        unavailableTimeSlots,
      );
    })
    .refine((data) => {
      if (!maxShiftLengthInMinutes || !data.start_time || !data.end_time)
        return true;

      const shiftDurationInMinutes = getShiftDurationInMinutes(
        data.start_time,
        data.end_time,
      );

      return shiftDurationInMinutes <= maxShiftLengthInMinutes;
    });
};
