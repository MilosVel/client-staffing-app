import { isEqual, startOfDay, subDays } from 'date-fns';

import type { MemberTimeEntry } from '@/store/weekly-schedule/initial-state';
import type { SelectOption, TransformedScheduleEntry } from '@/types';
import {
  convertMinutesToTime,
  convertTimeToMinutes,
} from '@/utils/format-time';

type TimeSlot = {
  start: number;
  end: number;
};

/**
 * Converts unavailable time slots to minute-based ranges
 */
function convertToMinuteSlots(slots: MemberTimeEntry[]): TimeSlot[] {
  return slots.map((slot) => {
    const startInMinutes = convertTimeToMinutes(slot.startTime);
    let endInMinutes = convertTimeToMinutes(slot.endTime);

    // For overnight shifts, only mark from start time until midnight
    if (slot.isOvernight) {
      endInMinutes = 24 * 60; // Midnight (end of day)
    }

    return { start: startInMinutes, end: endInMinutes };
  });
}

/**
 * Gets overnight shift slots from the previous day that extend into the current date
 */
function getPreviousDayOvernightSlots(
  allEntries: TransformedScheduleEntry[],
  currentDate: string,
): TimeSlot[] {
  const currentDateObj = startOfDay(new Date(currentDate));
  const previousDateObj = startOfDay(subDays(currentDateObj, 1));

  return allEntries.reduce<TimeSlot[]>((slots, entry) => {
    const entryDateObj = startOfDay(new Date(entry.date));

    if (isEqual(entryDateObj, previousDateObj) && entry.isOvernight) {
      slots.push({
        start: 0, // Start from midnight (12:00 AM)
        end: convertTimeToMinutes(entry.endTime),
      });
    }

    return slots;
  }, []);
}

/**
 * Checks if a time is unavailable based on the busy slots
 */
function isTimeUnavailable(
  timeInMinutes: number,
  busySlots: TimeSlot[],
): boolean {
  return busySlots.some(
    (slot) => timeInMinutes >= slot.start && timeInMinutes <= slot.end,
  );
}

/**
 * Generates time options with unavailable slots marked
 */
export function generateTimeOptionsExcludingUnavailable(
  interval: number,
  unavailableTimeSlots: MemberTimeEntry[],
  allEntries?: TransformedScheduleEntry[],
  currentDate?: string,
  isStartTimePicker = false,
): SelectOption[] {
  const times: SelectOption[] = [];
  const totalMinutesInDay = 24 * 60;

  // Convert current day unavailable slots to minute-based ranges
  const busySlots = convertToMinuteSlots(unavailableTimeSlots);

  // Add overnight slots from previous day (only for start time picker)
  const previousDaySlots =
    allEntries && currentDate && isStartTimePicker
      ? getPreviousDayOvernightSlots(allEntries, currentDate)
      : [];

  // Combine all busy slots
  const allBusySlots = [...busySlots, ...previousDaySlots];

  // Generate time options
  for (let i = 0; i <= totalMinutesInDay; i += interval) {
    const time = convertMinutesToTime(i);
    const timeInMinutes = convertTimeToMinutes(time);

    times.push({
      label: time,
      value: time,
      unavailable: isTimeUnavailable(timeInMinutes, allBusySlots),
    });
  }

  return times;
}
