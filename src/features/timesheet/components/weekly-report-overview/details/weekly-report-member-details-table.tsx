import {
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useMemo } from 'react';

import type { IShift } from '@/api/clients/dto/timesheet-dto';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/ui/table';
import { weeklyReportMemberDetailsTableColumns } from '@/features/timesheet/components/weekly-report-overview/details/weekly-report-member-details-table-columns';
import { usePermissionsData } from '@/store';

type WeeklyReportMemberDetailsTableProps = {
  data: IShift[] | undefined;
  isLoading?: boolean;
};

export function WeeklyReportMemberDetailsTable({
  isLoading = false,
  data,
}: WeeklyReportMemberDetailsTableProps) {
  const { permissions } = usePermissionsData();

  const tableData = useMemo(
    () => (isLoading ? Array(10).fill({}) : (data ?? [])),
    [isLoading, data],
  ) as IShift[];

  const tableColumns = useMemo(
    () =>
      isLoading
        ? weeklyReportMemberDetailsTableColumns.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-4 w-full" />,
          }))
        : weeklyReportMemberDetailsTableColumns,
    [isLoading],
  );

  const table = useReactTable<IShift>({
    data: tableData,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    manualFiltering: true,
    manualSorting: true,
    state: {
      columnVisibility: {
        ['hourly_charge']: permissions?.shift?.member_prices?.read,
        ['total_pay']: permissions?.shift?.member_prices?.read,
      },
    },
  });

  return <DataTable table={table} />;
}
