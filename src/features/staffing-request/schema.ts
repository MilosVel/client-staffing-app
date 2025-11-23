import { isAfter, isEqual, parse } from 'date-fns';
import { z } from 'zod';

import { getShiftDurationInMinutes } from '@/shared/utils/check-shift-duration';
import type { ProcessedChargeData } from '@/shared/utils/process-charges-data';
import { generateEndDate } from '@/utils/format-date';

const staffingRequestSchema = z
  .object({
    start_date: z.union([z.coerce.date(), z.string()]).optional(),
    end_date: z.union([z.coerce.date(), z.string()]).optional(),
    repeat_end_date: z.union([z.coerce.date(), z.string()]).optional(),
    dates: z.array(z.coerce.date()).default([]),
    start_time: z.string().min(1, 'Start time is required'),
    end_time: z.string().min(1, 'End time is required'),
    is_repeating: z.boolean().default(false),
    repeat_days: z.array(z.number()).default([]),
    name: z.string().default(''),
    staffing_positions: z
      .array(
        z.object({
          position_id: z.string().min(1, 'Position is required'),
          position_name: z.string(),
          open_shift_staff_number: z.string(),
          hourly_charge: z.string().min(1, 'Hourly charge is required'),
          selected_staff_details: z.array(
            z.object({
              id: z.number(),
              first_name: z.string(),
              last_name: z.string(),
              middle_name: z.union([z.string(), z.null()]),
              positions: z.union([
                z.array(
                  z.object({ member_id: z.number(), position_id: z.number() }),
                ),
                z.null(),
              ]),
              processedChargeData: z.custom<ProcessedChargeData>().optional(),
            }),
          ),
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
      if (data.is_repeating) {
        return data.start_date !== undefined;
      }
      return true;
    },
    { path: ['start_date'], error: 'Start date is required' },
  )
  .refine(
    (data) => {
      if (data.is_repeating) {
        return data.repeat_end_date !== undefined;
      }
      return true;
    },
    { path: ['repeat_end_date'], error: 'End date is required' },
  )
  .refine(
    (data) => {
      if (data.start_date || data.dates[0]) {
        const startDate = data.is_repeating ? data.start_date : data.dates[0];

        const start = parse(data.start_time, 'hh:mm a', startDate as Date);

        const end = generateEndDate({
          startTime: data.start_time,
          endTime: data.end_time,
          startDate: start,
        });

        return !isEqual(start, end);
      }
      return true;
    },
    { path: ['end_time'], error: 'Start and end time cannot be the same' },
  )
  .refine(
    (data) => {
      if (data.start_date || data.dates[0]) {
        const startDate = data.is_repeating ? data.start_date : data.dates[0];

        const start = parse(data.start_time, 'hh:mm a', startDate as Date);

        const end = generateEndDate({
          startTime: data.start_time,
          endTime: data.end_time,
          startDate: start,
        });

        return isAfter(end, start);
      }
      return true;
    },
    { path: ['end_time'], error: 'End time must be greater than start time' },
  )
  .refine(
    (data) => {
      if (data.is_repeating) {
        return data.repeat_days.length > 0;
      }
      return true;
    },
    { path: ['repeat_days'], error: 'At least one shift day is required' },
  )
  .refine(
    (data) => {
      if (!data.is_repeating) {
        return data.dates.length > 0;
      }
      return true;
    },
    { path: ['dates'], error: 'At least one shift date is required' },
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

const baseStaffingRequestFormSchema = z.object({
  on_site_contacts: z.array(z.string()).min(1, 'On site contact is required'),
  shift_type: z.string().min(1, 'Shift type is required'),
  location: locationSchema,
  schedules: z
    .array(staffingRequestSchema)
    .min(1, 'At least one schedule is required'),
});

export const staffingRequestFormSchema = baseStaffingRequestFormSchema.extend({
  location_details: z.custom<google.maps.places.Place>().nullable(),
});

export const templateCreateSchema = z
  .object({ template_name: z.string(), save_template: z.boolean() })
  .refine(
    (data) => {
      if (!data.template_name && data.save_template) {
        return data.template_name !== '';
      }
      return true;
    },
    { path: ['template_name'], error: 'Template name is required' },
  );

export const createStaffingRequestFormSchema = (
  maxShiftLengthInMinutes: number,
) => {
  return staffingRequestFormSchema.refine(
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

export type Schedules = z.infer<typeof baseStaffingRequestFormSchema> & {
  location_details: google.maps.places.Place | null;
};
export type Schedule = Schedules['schedules'][number];
export type Location = Schedules['location'];
export type StaffingPosition = Schedule['staffing_positions'][number];
export type TemplateCreateSchema = z.infer<typeof templateCreateSchema>;
