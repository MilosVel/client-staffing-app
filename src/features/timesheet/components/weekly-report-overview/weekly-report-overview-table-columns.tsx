import { createColumnHelper } from '@tanstack/react-table';

import type { IWeeklyReportMemberOverview } from '@/api/clients/dto/timesheet-dto';
import { Avatar } from '@/components/ui/avatar';
import { convertUppercaseToCapitalize } from '@/utils/common';
import { formatCurrency } from '@/utils/format-currency';
import { formatDecimalHoursToFullTime } from '@/utils/format-time';

const columnHelper = createColumnHelper<IWeeklyReportMemberOverview>();

export const weeklyReportOverviewColumns = [
  columnHelper.display({
    id: 'member',
    meta: {
      headerClassName: 'min-w-[120px]',
    },
    header: 'Member',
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
  columnHelper.accessor('total_hours', {
    id: 'total_hours',
    header: 'Total hours',
    cell: ({ row }) => (
      <p>
        {row.original.total_hours
          ? formatDecimalHoursToFullTime(row.original.total_hours || 0).fullTime
          : '/'}
      </p>
    ),
  }),
  columnHelper.accessor('total_pay', {
    id: 'total_pay',
    header: 'Total pay',
    cell: ({ row }) => <p>{formatCurrency(row.original.total_pay || 0)}</p>,
  }),
  columnHelper.display({
    id: 'status',
    header: 'Overall status',
    cell: ({ row }) => (
      <div>
        <p>{convertUppercaseToCapitalize(row.original.status)}</p>
      </div>
    ),
  }),
];
