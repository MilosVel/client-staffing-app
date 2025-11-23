import { createColumnHelper } from '@tanstack/react-table';

import type { IShift } from '@/api/clients/dto/shifts-dto';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MemberPosition } from '@/shared/components/member-position';
import { SHIFT_STATE } from '@/shared/constants';
import { getShiftCardStyle, getShiftStatus } from '@/shared/utils';
import { convertUppercaseToCapitalize } from '@/utils/common';
import { formatAddress } from '@/utils/format-address';
import { formatISOString } from '@/utils/format-date';
import { removeLeadingOneFromPhone } from '@/utils/format-phone';
import { cn } from '@/utils/theme';

const columnHelper = createColumnHelper<IShift>();

type OpenShiftTableColumnsProps = {
  selectedShifts: Set<number>;
  allSelected: boolean;
  someSelected: boolean;
  outlet?: { timezone?: string };
  isPublishing: boolean;
  isChargeVisible: boolean;
  handleSelectAll: (checked: boolean) => void;
  handleSelectShift: (shiftId: number, checked: boolean) => void;
  handlePublishShift: (shiftId: number) => void;
  handleDeleteShift: (shiftId: number) => void;
  handleCancelShift: (shiftId: number) => void;
};

export const createOpenShiftTableColumns = ({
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
  isChargeVisible,
}: OpenShiftTableColumnsProps) => [
  columnHelper.display({
    id: 'select',
    header: () => (
      <input
        type="checkbox"
        checked={allSelected}
        ref={(input) => {
          if (input) input.indeterminate = someSelected;
        }}
        onChange={(e) => handleSelectAll(e.target.checked)}
        className="rounded cursor-pointer mt-0.5"
      />
    ),
    cell: ({ row }) => (
      <input
        type="checkbox"
        checked={selectedShifts.has(row.original.id)}
        onChange={(e) => handleSelectShift(row.original.id, e.target.checked)}
        className="rounded cursor-pointer mt-1"
      />
    ),
    meta: {
      headerClassName: 'w-12',
    },
  }),

  columnHelper.accessor('status', {
    header: 'Status',
    cell: ({ row }) => {
      const { text, bg } = getShiftCardStyle(row.original.status);
      const statusText = getShiftStatus(row.original.status);
      return <p className={cn(bg, text)}>{statusText}</p>;
    },
  }),

  columnHelper.display({
    id: 'position_id',
    header: 'Position',
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <MemberPosition
          positionId={row.original.position.position_id}
          positionCharge={row.original.rate.hourly_charge || 0}
          isChargeVisible={isChargeVisible}
        />
      </div>
    ),
    meta: {
      headerClassName: 'min-w-[50px]',
    },
  }),

  columnHelper.display({
    id: 'time',
    header: 'Time',
    cell: ({ row }) => (
      <div className="flex flex-col">
        <div className="text-sm">
          <p>
            {`${formatISOString({
              date: row.original.shift_hours.start_time,
              formatOption: 'h:mm a',
              timezone: outlet?.timezone,
            })} - ${formatISOString({
              date: row.original.shift_hours.end_time,
              formatOption: 'h:mm a',
              timezone: outlet?.timezone,
            })}`}
          </p>
        </div>
        {row.original.is_overnight && (
          <Badge variant="outlineWarning" className="w-fit">
            Overnight
          </Badge>
        )}
      </div>
    ),
    meta: {
      headerClassName: 'min-w-[140px]',
    },
  }),

  columnHelper.display({
    id: 'address',
    header: 'Address',
    cell: ({ row }) => (
      <div className="flex flex-col items-start gap-2">
        <p>
          {formatAddress({
            city: row.original.address.city,
            state: row.original.address.state,
            street: row.original.address.street,
            street_number: row.original.address.street_number,
            zip: row.original.address.zip,
          })}
        </p>
        <div className="flex items-center gap-x-2">
          <p className="font-lexend">
            Location:{' '}
            <span className="font-inter">
              {convertUppercaseToCapitalize(
                row.original.location.location_type,
              )}
            </span>
          </p>
          <p className="font-lexend">
            Parking:{' '}
            <span className="font-inter">
              {convertUppercaseToCapitalize(row.original.location.parking_type)}
            </span>
          </p>
        </div>
      </div>
    ),
  }),

  columnHelper.accessor('primary_contact.full_name', {
    header: 'Primary contact',
    cell: ({ row }) => {
      return (
        <div className="flex items-center gap-x-2">
          <Avatar
            photo={row.original.primary_contact.photo_url}
            className="size-8"
          />
          <div className="flex flex-col">
            <p>{row.original.primary_contact.full_name}</p>
            <p>
              {removeLeadingOneFromPhone(
                row.original.primary_contact.phone_number,
              )}
            </p>
          </div>
        </div>
      );
    },
  }),

  columnHelper.display({
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => {
      const isDraft = row.original.status === SHIFT_STATE.DRAFT_OPEN;
      const isOpen = row.original.status === SHIFT_STATE.OPEN;

      return (
        <div className="flex items-center gap-2">
          {isDraft && (
            <>
              <Button
                size="sm"
                onClick={() => handlePublishShift(row.original.id)}
                disabled={isPublishing}
                variant="outline-primary"
              >
                Publish draft
              </Button>
              <Button
                size="sm"
                variant="outline-destructive"
                onClick={() => handleDeleteShift(row.original.id)}
              >
                Delete draft
              </Button>
            </>
          )}
          {isOpen && (
            <Button
              size="sm"
              variant="outline-destructive"
              onClick={() => handleCancelShift(row.original.id)}
            >
              Request Cancel
            </Button>
          )}
        </div>
      );
    },
    meta: {
      headerClassName: 'min-w-[220px]',
    },
  }),
];
