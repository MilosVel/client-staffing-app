import { createColumnHelper } from '@tanstack/react-table';

import type { IShift } from '@/api/clients/dto/timesheet-dto';
import { getBreakDisplayText } from '@/features/timesheet/utils/get-break-display-text';
import { ShiftStatus } from '@/shared/components/shift-status';
import { formatCurrency } from '@/utils/format-currency';
import { formatDateToString } from '@/utils/format-date';
import { formatDecimalHoursToFullTime } from '@/utils/format-time';
import { getWeekdayNameFromDayNumber } from '@/utils/weekday';

const columnHelper = createColumnHelper<IShift>();

export const weeklyReportMemberDetailsTableColumns = [
  columnHelper.accessor('date', {
    id: 'date',
    header: 'Date',
    cell: ({ row }) => (
      <p>
        {formatDateToString({
          date: new Date(row.original.date),
          formatOption: 'MM/dd/yyyy',
        })}
      </p>
    ),
  }),
  columnHelper.accessor('weekday', {
    id: 'weekday',
    header: 'Weekday',
    cell: ({ row }) => {
      return (
        <p>
          {getWeekdayNameFromDayNumber({
            dayNumber: row.original.weekday,
            useServerValues: true,
          })}
        </p>
      );
    },
  }),
  columnHelper.accessor('position.name', {
    id: 'position.name',
    header: 'Position',
    cell: ({ row }) => <p>{row.original.position.name}</p>,
  }),
  columnHelper.accessor('scheduled_hours', {
    id: 'scheduled_hours',
    header: 'Scheduled hours',
    cell: ({ row }) => (
      <p>
        {
          formatDecimalHoursToFullTime(row.original.scheduled_hours || 0)
            .fullTime
        }
      </p>
    ),
  }),
  columnHelper.accessor('actual_hours', {
    id: 'actual_hours',
    header: 'Hours on Shift',
    cell: ({ row }) => (
      <p>
        {row.original.actual_hours
          ? formatDecimalHoursToFullTime(row.original.actual_hours).fullTime
          : '/'}
      </p>
    ),
  }),
  columnHelper.accessor('hourly_charge', {
    id: 'hourly_charge',
    header: 'Hourly charge',
    cell: ({ row }) => <p>{formatCurrency(row.original.hourly_charge || 0)}</p>,
  }),
  columnHelper.accessor('total_pay', {
    id: 'total_pay',
    header: 'Total pay',
    cell: ({ row }) => <p>{formatCurrency(row.original.total_pay || 0)}</p>,
  }),
  columnHelper.display({
    id: 'status',
    header: 'Status',
    cell: ({ row }) => <ShiftStatus shiftStatus={row.original.status} />,
  }),
  columnHelper.display({
    id: 'break',
    header: 'Break',
    cell: ({ row }) => <p>{getBreakDisplayText(row.original)}</p>,
  }),
];
