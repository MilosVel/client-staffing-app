import { createColumnHelper } from '@tanstack/react-table';

import type { IMemberOnShift } from '@/api/clients/dto/timesheet-dto';
import { Avatar } from '@/components/ui/avatar';
import { getBreakDisplayText } from '@/features/timesheet/utils/get-break-display-text';
import { ShiftStatus } from '@/shared/components/shift-status';
import { formatCurrency } from '@/utils/format-currency';
import { formatISOString } from '@/utils/format-date';

const columnHelper = createColumnHelper<IMemberOnShift>();

export const dailyShiftTimelineColumns = [
  columnHelper.display({
    id: 'member',
    header: 'Member',
    meta: {
      headerClassName: 'min-w-[120px]',
    },
    cell: ({ row }) => (
      <div className="flex items-center">
        <Avatar photo={row.original.photo_url} className="rounded-md" />
        <p className="ml-3">
          {row.original.first_name} {row.original.middle_name}{' '}
          {row.original.last_name}
        </p>
      </div>
    ),
  }),
  columnHelper.accessor('position.name', {
    id: 'position.name',
    header: 'Position',
    cell: ({ row }) => <span>{row.original.position.name}</span>,
  }),
  columnHelper.display({
    id: 'status',
    header: 'Shift Status',
    cell: ({ row }) => <ShiftStatus shiftStatus={row.original.status} />,
  }),
  columnHelper.display({
    id: 'clock_in',
    header: 'Clock in Time',
    cell: ({
      row,
      table: {
        options: { meta },
      },
    }) => (
      <p>
        {row.original.clock_in_time
          ? formatISOString({
              date: row.original.clock_in_time,
              formatOption: 'h:mm:ss a',
              timezone: meta?.outletTimezone,
            })
          : '/'}
      </p>
    ),
  }),
  columnHelper.display({
    id: 'clock_out_time',
    header: 'Clock out Time',
    cell: ({
      row,
      table: {
        options: { meta },
      },
    }) => (
      <p>
        {row.original.clock_out_time
          ? formatISOString({
              date: row.original.clock_out_time,
              formatOption: 'h:mm:ss a',
              timezone: meta?.outletTimezone,
            })
          : '/'}
      </p>
    ),
  }),
  columnHelper.display({
    id: 'break',
    header: 'Break',
    cell: ({ row }) => <p>{getBreakDisplayText(row.original)}</p>,
  }),
  columnHelper.accessor('hourly_charge', {
    id: 'hourly_charge',
    header: 'Hourly Charge',
    cell: ({ row }) => <p>{formatCurrency(row.original.hourly_charge)}</p>,
  }),
];
