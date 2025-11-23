import {
  type PaginationState,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useMemo, useState } from 'react';

import type {
  IDailyShiftTimelineResponse,
  IMemberOnShift,
} from '@/api/clients/dto/timesheet-dto';
import { DailyShiftMemberDetails } from '@/app/routes/main/shift/timesheet/daily-shift-timeline/daily-shift-member-details';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/ui/table';
import { Pagination } from '@/components/ui/table/pagination';
import { useGetCurrentClient } from '@/features/auth/api/queries';
import { dailyShiftTimelineColumns } from '@/features/timesheet/components/daily-shift-timeline-table/daily-shift-timeline-table-columns';
import { useDisclosure } from '@/hooks';
import { usePermissionsData } from '@/store';

type DailyShiftTimelineTableProps = {
  data: IDailyShiftTimelineResponse | undefined;
  isLoading: boolean;
  pagination: PaginationState;
  onPaginationChange: (pagination: PaginationState) => void;
};

export function DailyShiftTimelineTable({
  isLoading,
  data,
  pagination,
  onPaginationChange,
}: DailyShiftTimelineTableProps) {
  const [memberOnShift, setMemberOnShift] = useState<IMemberOnShift>();

  const { data: currentClientData } = useGetCurrentClient();

  const { toggle: toggleDetailsDialog, isOpen: isDetailsDialogOpen } =
    useDisclosure();

  const { permissions } = usePermissionsData();

  const tableData = useMemo(
    () => (isLoading ? Array(10).fill({}) : (data?.members ?? [])),
    [isLoading, data?.members],
  ) as IMemberOnShift[];

  const tableColumns = useMemo(
    () =>
      isLoading
        ? dailyShiftTimelineColumns.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-4 w-full" />,
          }))
        : dailyShiftTimelineColumns,
    [isLoading],
  );

  const table = useReactTable<IMemberOnShift>({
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
        ['hourly_charge']: permissions?.shift?.member_prices?.read,
      },
    },
    meta: {
      outletTimezone: currentClientData?.outlet?.timezone,
    },
  });

  return (
    <>
      <DataTable
        table={table}
        onRowClick={(item) => {
          setMemberOnShift(item.original);
          toggleDetailsDialog();
        }}
        className="cursor-pointer"
      />
      {!!data?.total_pages && <Pagination table={table} />}

      <CommonDialog
        title="Shift details"
        isOpen={isDetailsDialogOpen}
        onOpenChange={toggleDetailsDialog}
        content={
          <DailyShiftMemberDetails
            memberDetails={memberOnShift as IMemberOnShift}
          />
        }
        className="max-w-3xl overflow-auto"
      />
    </>
  );
}
