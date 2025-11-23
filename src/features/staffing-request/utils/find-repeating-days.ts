import { findArrayUnion } from '@/utils/common';
import { generateWeekDays, getUniqueDatesInRange } from '@/utils/format-date';

const weekDays = generateWeekDays({ shortWeekDay: false });

export function findRepeatingDays({
  dateFrom,
  dateTo,
  selectedDays,
}: {
  dateFrom: Date;
  dateTo: Date;
  selectedDays: number[];
}) {
  const uniqueDaysInDateRange = getUniqueDatesInRange(dateFrom, dateTo);

  const filteredWeekDays = weekDays.reduce((acc, item) => {
    if (uniqueDaysInDateRange.includes(item.label)) {
      acc.push(item.value);
    }

    return acc;
  }, [] as number[]);

  return findArrayUnion(filteredWeekDays, selectedDays);
}
