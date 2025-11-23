import { differenceInCalendarDays } from 'date-fns';

import type { ShiftDetails } from '@/store/weekly-schedule/initial-state';
import { formatISOString } from '@/utils/format-date';

export function ShiftTimeDetails({
  data,
  timezone,
}: {
  data: ShiftDetails | null;
  timezone: string;
}) {
  // TODO: REMOVE ONCE BACKEND FIX ISSUE
  const isOvernightShift =
    data?.schedule?.shift?.is_overnight ||
    differenceInCalendarDays(
      formatISOString({
        date: data?.schedule?.end_time as string,
        formatOption: 'M/d/yyyy h:mm:ss a',
        timezone,
      }),
      data?.schedule?.date as string,
    ) > 0;

  return (
    <p>
      <span className="font-lexend">Shift time: </span>
      <span>
        {formatISOString({
          date: data?.schedule?.start_time as string,
          formatOption: 'h:mm a',
          timezone,
        })}{' '}
        -{' '}
        {formatISOString({
          date: data?.schedule?.end_time as string,
          formatOption: 'h:mm a',
          timezone,
        })}
      </span>
      {isOvernightShift && (
        <span className="ml-1 text-left font-lexend text-warning">
          {`(Overnight shift)`}
        </span>
      )}
    </p>
  );
}
