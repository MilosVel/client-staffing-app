import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { memo, useMemo } from 'react';

import type { IShift, IWeeklyOpenShift } from '@/api/clients/dto/shifts-dto';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/ui/table';
import { createOpenShiftTableColumns } from '@/features/weekly-schedule/components/weekly-member-shifts-table/open-shift-table-columns';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { usePermissionsData, useWeeklyScheduleData } from '@/store';

type OpenShiftTableProps = {
  data: IWeeklyOpenShift | undefined;
  isLoading: boolean;
  selectedShifts: Set<number>;
  allSelected: boolean;
  someSelected: boolean;
  isPublishing: boolean;
  isSelectedDateInPast: boolean;
  handleSelectAll: (checked: boolean) => void;
  handleSelectShift: (shiftId: number, checked: boolean) => void;
  handlePublishShift: (shiftId: number) => void;
  handleDeleteShift: (shiftId: number) => void;
  handleCancelShift: (shiftId: number) => void;
};

function OpenShiftTableComponent({
  data,
  isLoading,
  selectedShifts,
  allSelected,
  someSelected,
  isPublishing,
  handleSelectAll,
  handleSelectShift,
  handlePublishShift,
  handleDeleteShift,
  handleCancelShift,
  isSelectedDateInPast,
}: OpenShiftTableProps) {
  const { data: outlet } = useGetCurrentOutletDetails();
  const { openShiftDetails } = useWeeklyScheduleData();
  const { permissions } = usePermissionsData();

  const columns = createOpenShiftTableColumns({
    selectedShifts,
    allSelected,
    someSelected,
    outlet,
    isPublishing,
    handleSelectAll,
    handleSelectShift,
    handlePublishShift,
    handleDeleteShift,
    handleCancelShift,
    isChargeVisible: !!permissions?.outlet?.open_shift_charges?.read,
  });

  const tableData = useMemo(
    () =>
      isLoading
        ? Array(openShiftDetails?.numberOfOpenShifts).fill({})
        : (data?.shifts ?? []),
    [isLoading, data?.shifts, openShiftDetails?.numberOfOpenShifts],
  ) as IShift[];

  const tableColumns = useMemo(
    () =>
      isLoading
        ? columns.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-10 w-full" />,
          }))
        : columns,
    [isLoading, columns],
  );

  const table = useReactTable<IShift>({
    data: tableData,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    getRowId: (row) => row?.id?.toString(),
    state: {
      columnVisibility: {
        select: !isSelectedDateInPast,
        actions: !isSelectedDateInPast,
      },
    },
  });

  return (
    <DataTable
      table={table}
      noResultsMessage="No open shifts available for selected date."
    />
  );
}

export const OpenShiftTable = memo(OpenShiftTableComponent);
