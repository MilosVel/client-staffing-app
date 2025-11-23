import type { Schedule } from '@/features/staffing-request/schema';
import { normalizeDate } from '@/utils/format-date';

export function normalizeSchedule(schedule: Schedule[]) {
  const formattedSchedule: Schedule[] = schedule.map((item) => {
    return {
      ...item,
      dates: item.dates.length
        ? item.dates.map((date) => normalizeDate(date) as Date)
        : [],
      start_date: normalizeDate(item.start_date),
      repeat_end_date: normalizeDate(item.repeat_end_date),
    };
  });

  return formattedSchedule;
}
