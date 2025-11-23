import {
  type PaginationState,
  type Row,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useMemo } from 'react';
import { useNavigate } from 'react-router';

import type {
  IWeeklyReportMemberOverview,
  IWeeklyReportOverviewResponse,
} from '@/api/clients/dto/timesheet-dto';
import { appRoutes } from '@/app/config/app-routes';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/ui/table';
import { Pagination } from '@/components/ui/table/pagination';
import { weeklyReportOverviewColumns } from '@/features/timesheet/components/weekly-report-overview/weekly-report-overview-table-columns';
import { usePermissionsData } from '@/store';

type WeeklyReportOverviewTableProps = {
  data: IWeeklyReportOverviewResponse | undefined;
  isLoading: boolean;
  pagination: PaginationState;
  onPaginationChange: (pagination: PaginationState) => void;
};

export function WeeklyReportOverviewTable({
  isLoading,
  data,
  pagination,
  onPaginationChange,
}: WeeklyReportOverviewTableProps) {
  const { permissions } = usePermissionsData();

  const navigate = useNavigate();

  const tableData = useMemo(
    () => (isLoading ? Array(10).fill({}) : (data?.members ?? [])),
    [isLoading, data?.members],
  ) as IWeeklyReportMemberOverview[];

  const tableColumns = useMemo(
    () =>
      isLoading
        ? weeklyReportOverviewColumns.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-4 w-full" />,
          }))
        : weeklyReportOverviewColumns,
    [isLoading],
  );

  const table = useReactTable<IWeeklyReportMemberOverview>({
    data: tableData,
    columns: tableColumns,
    pageCount: data?.total_pages,
    onPaginationChange: (updater) => {
      if (typeof updater !== 'function') return;
      const newPageInfo = updater(pagination);
      onPaginationChange(newPageInfo);
    },
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    manualFiltering: true,
    manualSorting: true,
    state: {
      pagination,
      columnVisibility: {
        ['total_pay']: permissions?.shift?.member_prices?.read,
      },
    },
  });

  const handleRowClick = (item: Row<IWeeklyReportMemberOverview>) => {
    navigate(appRoutes.main.timesheet.weeklyReportOverview.details, {
      state: {
        memberOnShift: item.original,
      },
    });
  };

  return (
    <>
      <DataTable
        table={table}
        onRowClick={handleRowClick}
        className="cursor-pointer"
      />
      {!!data?.total_pages && <Pagination table={table} />}
    </>
  );
}
