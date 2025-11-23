import { parseISO, type Day } from 'date-fns';

import { formatDateToUTC, getWeekdayStartInZone } from '@/utils/format-date';

export function createOutletStartDate(weekDayStart: Day, timezone: string) {
  const outletStartDate = getWeekdayStartInZone({
    date: new Date(),
    weekday: weekDayStart,
    timezone,
  });

  const outletStartDateInUtc = formatDateToUTC(
    parseISO(outletStartDate),
    timezone,
  );

  return outletStartDateInUtc;
}
