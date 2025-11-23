import { createColumnHelper } from '@tanstack/react-table';

import type { IOutlet } from '@/api/company/dto/auth-dto';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ViewRolePermissions } from '@/features/outlets/components/outlets-table/view-role-permissions';
import { SelectOutlet } from '@/features/outlets/components/select-outlet/select-outlet';
import { convertUppercaseToCapitalize } from '@/utils/common';
import { formatAddress } from '@/utils/format-address';
import { removeLeadingOneFromPhone } from '@/utils/format-phone';

const columnHelper = createColumnHelper<IOutlet>();

export const outletTableColumns = [
  columnHelper.accessor('company.name', {
    id: 'companyName',
    header: 'Company name',
    meta: {
      headerClassName: 'min-w-[120px]',
    },
    cell: ({ row }) => (
      <div className="flex items-center">
        <Avatar
          photo={row.original.company.logo_url}
          placeholderFallback="company"
        />
        <p className="ml-3">{row.original.company.name}</p>
      </div>
    ),
  }),
  columnHelper.accessor('name', {
    id: 'outlet',
    header: 'Outlet',
    cell: ({ row }) => <p>{row.original.name}</p>,
  }),
  columnHelper.display({
    id: 'outletContact',
    header: 'Outlet contact',
    cell: ({ row }) => (
      <div>
        <p>{row.original.email}</p>
        <p>{removeLeadingOneFromPhone(row.original.phone_number)}</p>
      </div>
    ),
  }),
  columnHelper.accessor('contact_type', {
    id: 'contact_type',
    header: 'Contact type',
    cell: ({ row }) => {
      return (
        <p>{convertUppercaseToCapitalize(row.original.contact_type || '')}</p>
      );
    },
  }),
  columnHelper.accessor('role.name', {
    id: 'roleName',
    header: 'Role in outlet',
    cell: ({ row }) => <p>{row.original.role.name}</p>,
  }),
  columnHelper.display({
    id: 'viewPermissions',
    header: 'Permissions',
    cell: ({ row }) => (
      <ViewRolePermissions
        outletId={row.original.id as number}
        role={row.original.role}
        triggerButton={
          <Button variant="link" className="p-0 hover:bg-transparent">
            View permissions
          </Button>
        }
      />
    ),
  }),
  columnHelper.display({
    id: 'businessAddress',
    header: 'Business address',
    cell: ({ row }) => {
      const formattedAddress = formatAddress({
        street_number: row.original.street_number,
        street: row.original.street,
        city: row.original.city,
        state: row.original.state,
        zip: row.original.zip,
      });

      return (
        <div className="space-y-2 whitespace-pre-wrap">
          <p>{formattedAddress}</p>
        </div>
      );
    },
  }),
  columnHelper.display({
    id: 'actions',
    cell: ({
      row,
      table: {
        options: { meta },
      },
    }) => {
      const isDisabled = meta?.currentOutletId === row.original.id;

      return (
        <div className="flex items-center gap-x-4">
          <SelectOutlet
            outletId={row.original.id as number}
            outletName={row.original.name}
            triggerButton={
              <Button variant="outline" disabled={isDisabled}>
                {isDisabled ? 'Selected outlet' : 'Select outlet'}
              </Button>
            }
          />
        </div>
      );
    },
  }),
];
