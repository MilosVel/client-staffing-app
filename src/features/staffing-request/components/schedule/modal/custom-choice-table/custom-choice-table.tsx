import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { useMemo } from 'react';

import type { IGetCustomChoiceMember } from '@/api/clients/dto/shifts-dto';
import { Skeleton } from '@/components/ui/skeleton';
import { DataTable } from '@/components/ui/table';
import { customChoiceTableColumns } from '@/features/staffing-request/components/schedule/modal/custom-choice-table/custom-choice-table-columns';
import type { StaffingPosition } from '@/features/staffing-request/schema';
import { processChargeData } from '@/shared/utils/process-charges-data';

type CustomChoiceTableProps = {
  data: IGetCustomChoiceMember[] | undefined;
  isLoading: boolean;
  selected_staff: number[];
  handleSelectStaff: React.Dispatch<React.SetStateAction<StaffingPosition>>;
};

export function CustomChoiceTable({
  data,
  isLoading,
  selected_staff,
  handleSelectStaff,
}: CustomChoiceTableProps) {
  const tableData = useMemo(
    () => (isLoading ? Array(10).fill({}) : (data ?? [])),
    [isLoading, data],
  ) as IGetCustomChoiceMember[];

  const tableColumns = useMemo(
    () =>
      isLoading
        ? customChoiceTableColumns.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-4 w-full" />,
          }))
        : customChoiceTableColumns,
    [isLoading],
  );

  const table = useReactTable<IGetCustomChoiceMember>({
    data: tableData,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    meta: {
      selected_staff,
      handleSelectStaff: (selectedStaff: IGetCustomChoiceMember) => {
        handleSelectStaff((prev) => {
          const currentStaffIds = prev.selected_staff_details.map(
            (staff) => staff.id,
          );

          const processedChargeData = processChargeData(
            selectedStaff.charge_by_date?.charge_by_date_map,
          );

          return {
            ...prev,
            selected_staff_details: currentStaffIds.includes(selectedStaff.id)
              ? prev.selected_staff_details.filter(
                  (member) => member.id !== selectedStaff.id,
                )
              : [
                  ...prev.selected_staff_details,
                  {
                    ...selectedStaff,
                    processedChargeData,
                  },
                ],
          };
        });
      },
    },
  });

  return <DataTable table={table} />;
}
