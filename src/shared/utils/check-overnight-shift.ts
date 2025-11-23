import { differenceInCalendarDays } from 'date-fns';

import { generateEndDate, generateStartDate } from '@/utils/format-date';

export function checkIsOvernightShift(
  startTime: string,
  startDate: Date,
  endTime: string,
) {
  if (!startDate) return false;

  const fullStartDate = generateStartDate(startDate, startTime);
  const fullEndDate = generateEndDate({
    startTime,
    startDate,
    endTime,
  });

  return differenceInCalendarDays(fullEndDate, fullStartDate) > 0;
}
