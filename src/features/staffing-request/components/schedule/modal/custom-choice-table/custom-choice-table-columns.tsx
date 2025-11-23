import { createColumnHelper } from '@tanstack/react-table';

import type { IGetCustomChoiceMember } from '@/api/clients/dto/shifts-dto';
import { Button } from '@/components/ui/button';
import { ChargeDetails } from '@/shared/components/staffing-request/charges-details';
import { CurrentChargeDetails } from '@/shared/components/staffing-request/current-charge-details';
import { processChargeData } from '@/shared/utils/process-charges-data';

const columnHelper = createColumnHelper<IGetCustomChoiceMember>();

export const customChoiceTableColumns = [
  columnHelper.accessor('id', {
    id: 'fullName',
    size: 130,
    header: 'Name',
    cell: ({ row }) => (
      <p>
        {row.original.first_name} {row.original.middle_name}{' '}
        {row.original.last_name}
      </p>
    ),
    enableSorting: false,
  }),
  columnHelper.display({
    id: 'shiftsWithYourStafff',
    header: 'Shifts with your staff',
    cell: () => {
      return <p>/</p>;
    },
    size: 100,
  }),
  columnHelper.display({
    id: 'mostRecentShift',
    header: 'Most recent shift',
    cell: () => {
      return <p>/</p>;
    },
    size: 80,
  }),
  columnHelper.display({
    id: 'charge',
    header: 'Charge',
    meta: {
      headerClassName: 'min-w-[180px]',
    },
    cell: ({ row }) => {
      const memberChargesData = processChargeData(
        row.original.charge_by_date?.charge_by_date_map,
      );

      return (
        memberChargesData?.currentHourlyRate && (
          <div>
            <CurrentChargeDetails
              currentCharge={memberChargesData.currentHourlyRate}
              isTitleVisible={!!memberChargesData?.descriptions?.length}
            />
            {!!memberChargesData?.descriptions?.length && (
              <ChargeDetails chargeData={memberChargesData} />
            )}
          </div>
        )
      );
    },
  }),
  columnHelper.display({
    id: 'staffSelect',
    cell: ({ row, table }) => {
      const isStaffMemberSelected =
        table.options.meta?.selected_staff?.includes(row.original.id);

      const buttonText = isStaffMemberSelected ? 'Remove' : 'Select';

      return (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            table.options.meta?.handleSelectStaff?.(row.original);
          }}
        >
          {buttonText}
        </Button>
      );
    },
    size: 100,
  }),
];
