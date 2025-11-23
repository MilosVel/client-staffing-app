import {
  type PaginationState,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useMemo } from 'react';

import type { IOutlet } from '@/api/company/dto/auth-dto';
import type { IGetOutletListResponse } from '@/api/outlets/dto/outlets-dto';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/ui/table';
import { Pagination } from '@/components/ui/table/pagination';
import { outletTableColumns } from '@/features/outlets/components/outlets-table/outlet-table-columns';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { usePermissionsData } from '@/store/permissions/permissions-store';

type OutletsTableProps = {
  data: IGetOutletListResponse | undefined;
  isLoading: boolean;
  pagination: PaginationState;
  onPaginationChange: (pagination: PaginationState) => void;
};

export function OutletsTable({
  isLoading,
  data,
  pagination,
  onPaginationChange,
}: OutletsTableProps) {
  const { data: outlet } = useGetCurrentOutletDetails();
  const { permissions } = usePermissionsData();

  const tableData = useMemo(
    () => (isLoading ? Array(10).fill({}) : (data?.outlets ?? [])),
    [isLoading, data?.outlets],
  ) as IOutlet[];

  const tableColumns = useMemo(
    () =>
      isLoading
        ? outletTableColumns.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-4 w-full" />,
          }))
        : outletTableColumns,
    [isLoading],
  );

  const table = useReactTable<IOutlet>({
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
        viewPermissions: permissions?.company?.roles?.read,
      },
    },
    meta: {
      currentOutletId: outlet?.id as number,
    },
  });

  return (
    <>
      <DataTable table={table} />
      {!!data?.total_pages && <Pagination table={table} />}
    </>
  );
}
