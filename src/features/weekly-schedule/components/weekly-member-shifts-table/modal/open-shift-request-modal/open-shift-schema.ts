import { isAfter, isEqual, parse } from 'date-fns';
import { z } from 'zod';

import { getShiftDurationInMinutes } from '@/shared/utils/check-shift-duration';
import type { ProcessedChargeData } from '@/shared/utils/process-charges-data';
import type { MemberTimeEntry } from '@/store/weekly-schedule/initial-state';
import { generateEndDate } from '@/utils/format-date';
import { checkIsTimeRangeValid } from '@/utils/format-time';

const staffingRequestSchema = z
  .object({
    start_time: z.string().min(1, 'Start time is required'),
    end_time: z.string().min(1, 'End time is required'),
    staffing_positions: z
      .array(
        z.object({
          position_id: z.string().min(1, 'Position is required'),
          position_name: z.string(),
          hourly_charge: z.string().min(1, 'Hourly charge is required'),
          apparel_footwear_id: z.string().optional(),
          apparel_description: z
            .string()
            .optional()
            .refine((val) => !val || val.trim().length > 0, {
              message: 'Dress code description cannot be only whitespace',
            }),
          apparel_name: z.string(),
          apparel_upper_id: z.string().optional(),
          apparel_lower_id: z.string().optional(),
          apparel_style_id: z.string().optional(),
          instructions: z.string().min(1, 'Instructions is required'),
          requisites: z.string().min(1, 'Requisites is required'),
          openShiftProcessedChargeData: z
            .custom<ProcessedChargeData>()
            .optional(),
        }),
      )
      .min(1, 'Position is required'),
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
    { path: ['end_time'], error: 'Start and end time cannot be the same' },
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
    { path: ['end_time'], error: 'End time must be greater than start time' },
  );

const locationSchema = z.object(
  {
    timezone: z.string().optional(),
    street: z.string().min(1, 'Location is required'),
    parking_type: z.string().min(1, 'Parking type is required'),
    shift_location_type: z.string().min(1, 'Shift location is required'),
    location_instructions: z
      .string()
      .min(1, 'Location instructions are required'),
  },
  {
    error: (issue) => {
      if (issue.code === 'invalid_type') {
        return { message: 'Location is required' };
      }
    },
  },
);

export const openShiftFormSchema = z.object({
  on_site_contacts: z.array(z.string()).min(1, 'On site contact is required'),
  shift_type: z.string().min(1, 'Shift type is required'),
  location: locationSchema,
  schedules: z
    .array(staffingRequestSchema)
    .min(1, 'At least one schedule is required'),
  number_of_open_shifts: z.string().min(1, 'Number of open shifts is required'),
  location_details: z.custom<google.maps.places.Place>().nullable(),
  initial_address: z.string(),
});

export const createOpenShiftFormSchema = (
  unavailableTimeSlots: MemberTimeEntry[],
  maxShiftLengthInMinutes: number,
) => {
  return openShiftFormSchema
    .refine(
      (data) => {
        if (!unavailableTimeSlots.length) return true;

        return data.schedules.every((schedule) => {
          if (!schedule.start_time || !schedule.end_time) return true;

          return checkIsTimeRangeValid(
            schedule.start_time,
            schedule.end_time,
            unavailableTimeSlots,
          );
        });
      },
      {
        error: 'Selected time range includes unavailable slots',
        path: ['schedules'],
      },
    )
    .refine(
      (data) => {
        if (!maxShiftLengthInMinutes) return true;

        return data.schedules.every((schedule) => {
          if (!schedule.start_time || !schedule.end_time) return true;

          const shiftDurationInMinutes = getShiftDurationInMinutes(
            schedule.start_time,
            schedule.end_time,
          );

          return shiftDurationInMinutes <= maxShiftLengthInMinutes;
        });
      },
      {
        error: `Shift cannot be longer than ${maxShiftLengthInMinutes} minutes`,
        path: ['schedules'],
      },
    );
};

export type OpenShiftSchedules = z.infer<typeof openShiftFormSchema>;
export type OpenShiftSchedule = OpenShiftSchedules['schedules'][number];
export type OpenShiftLocation = OpenShiftSchedules['location'];
export type OpenShiftStaffingPosition =
  OpenShiftSchedule['staffing_positions'][number];

export type OpenShiftSchema = z.infer<typeof openShiftFormSchema>;
