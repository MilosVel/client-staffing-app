import {
  addMinutes,
  differenceInMinutes,
  format,
  parse,
  startOfDay,
} from 'date-fns';

import { checkIsOvernightShift } from '@/shared/utils/check-overnight-shift';
import type { MemberTimeEntry } from '@/store/weekly-schedule/initial-state';
import type { SelectOption } from '@/types';

export function convertTimeToMinutes(time: string) {
  const parsedTime = parse(time, 'h:mm a', new Date());
  return differenceInMinutes(parsedTime, startOfDay(parsedTime));
}

export function convertMinutesToTime(minutes: number) {
  const time = addMinutes(startOfDay(new Date()), minutes);
  return format(time, 'h:mm a');
}

export function generateTimeOptions(interval: number) {
  const times: SelectOption[] = [];
  const totalMinutesInDay = 24 * 60;

  for (let i = 0; i <= totalMinutesInDay; i += interval) {
    const time = convertMinutesToTime(i);
    times.push({ label: time, value: time });
  }

  return times;
}

export function convert24To12Format(time24: string) {
  const [hours, minutes] = time24.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return format(date, 'h:mm a');
}

export function checkIsTimeRangeValid(
  startTime: string,
  endTime: string,
  unavailableTimeSlots: MemberTimeEntry[],
) {
  if (!startTime || !endTime) return true;

  const startInMinutes = convertTimeToMinutes(startTime);
  let endInMinutes = convertTimeToMinutes(endTime);

  const isOvernight = checkIsOvernightShift(startTime, new Date(), endTime);

  if (isOvernight) {
    endInMinutes += 24 * 60;
  }

  return !unavailableTimeSlots.some((slot) => {
    const slotStartInMinutes = convertTimeToMinutes(slot.startTime);
    let slotEndInMinutes = convertTimeToMinutes(slot.endTime);

    if (slot.isOvernight) {
      slotEndInMinutes += 24 * 60;
    }

    return (
      startInMinutes < slotEndInMinutes && endInMinutes > slotStartInMinutes
    );
  });
}

export function formatMinutesInFullTime(totalMinutes: number) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = Math.floor(totalMinutes % 60);
  const seconds = Math.round((totalMinutes * 60) % 60);

  const fullTime: string[] = [];

  if (hours > 0) fullTime.push(`${hours}h`);
  if (minutes > 0) fullTime.push(`${minutes}min`);
  if (seconds > 0) fullTime.push(`${seconds}s`);

  return {
    hours,
    minutes,
    seconds,
    fullTime: fullTime.join(' '),
  };
}

export function formatDecimalHoursToFullTime(decimalHours: number) {
  const totalMinutes = decimalHours * 60;
  return formatMinutesInFullTime(totalMinutes);
}
