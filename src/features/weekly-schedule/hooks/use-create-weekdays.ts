import { eachDayOfInterval, endOfWeek, format, startOfWeek } from 'date-fns';
import { useMemo } from 'react';

import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { getWeekdayNumberFromName } from '@/utils/weekday';

export function useCreateWeekdays(selectedDate: Date) {
  const { data: outlet } = useGetCurrentOutletDetails();

  const outlet_week_start = getWeekdayNumberFromName({
    weekdayName: outlet?.week_start_day || '',
  });

  const start = startOfWeek(selectedDate, {
    weekStartsOn: outlet_week_start,
  });
  const end = endOfWeek(selectedDate, {
    weekStartsOn: outlet_week_start,
  });

  const weekDates = useMemo(() => {
    return eachDayOfInterval({ start, end }).map((date) => ({
      date,
      formatted: format(date, 'yyyy-MM-dd'),
      preview: format(date, 'EEE M/d'),
    }));
  }, [end, start]);

  return { weekDates };
}
