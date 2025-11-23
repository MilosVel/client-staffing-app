import type { Day } from 'date-fns';

// 0 for dayjs is sunday, for our server 0 is monday
const WEEKDAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

export const getWeekdayNameFromDayNumber = ({
  dayNumber,
  useServerValues = false,
}: {
  dayNumber: number;
  useServerValues: boolean;
}) => {
  if (useServerValues) {
    return WEEKDAYS[dayNumber] || '';
  } else {
    const weekdayIndex = dayNumber === 0 ? 6 : dayNumber - 1;
    return WEEKDAYS[weekdayIndex] || '';
  }
};

export const getWeekdayNumberFromName = ({
  weekdayName,
  useServerValues = false,
}: {
  weekdayName: string;
  useServerValues?: boolean;
}): Day => {
  const index = WEEKDAYS.findIndex((day) => day === weekdayName);
  if (index === -1) return 0 as Day;

  return (useServerValues ? index : (index + 1) % 7) as Day;
};
