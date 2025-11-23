import { differenceInCalendarDays } from 'date-fns';

import type { IMemberScheduleEntry } from '@/api/clients/dto/shifts-dto';
import type { TransformedScheduleEntry } from '@/types';
import { formatISOString } from '@/utils/format-date';

/**
 * Transforms member schedule entries to outlet timezone format
 * Includes all entries (both current client and other clients) to properly mark unavailable times
 */
export function transformScheduleEntriesToOutletTimezone(
  allEntries: IMemberScheduleEntry[] | undefined,
  outletTimezone: string | undefined,
): TransformedScheduleEntry[] {
  if (!allEntries || !outletTimezone) {
    return [];
  }

  return allEntries.map((item) => {
    // TODO: REMOVE ONCE BACKEND FIX ISSUE
    const isOvernightShift =
      differenceInCalendarDays(
        formatISOString({
          date: item?.end_time as string,
          formatOption: 'M/d/yyyy h:mm:ss a',
          timezone: outletTimezone,
        }),
        item?.date as string,
      ) > 0;

    return {
      date: formatISOString({
        date: item.start_time,
        formatOption: 'yyyy-MM-dd',
        timezone: outletTimezone,
      }),
      startTime: formatISOString({
        date: item.start_time,
        formatOption: 'h:mm a',
        timezone: outletTimezone,
      }),
      endTime: formatISOString({
        date: item.end_time,
        formatOption: 'h:mm a',
        timezone: outletTimezone,
      }),
      isOvernight:
        item?.is_overnight || item?.shift?.is_overnight || isOvernightShift,
    };
  });
}
