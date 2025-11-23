import { differenceInCalendarDays } from 'date-fns';
import { MapPin, TimerIcon, Users } from 'lucide-react';

import type {
  IMemberDetails,
  IMemberScheduleEntry,
} from '@/api/clients/dto/shifts-dto';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { MemberPosition } from '@/shared/components/member-position';
import { ShiftStatus } from '@/shared/components/shift-status';
import { getShiftCardStyle } from '@/shared/utils';
import { usePermissionsData, useWeeklyScheduleActions } from '@/store';
import { formatAddress } from '@/utils/format-address';
import { formatISOString } from '@/utils/format-date';
import { cn } from '@/utils/theme';

type ShiftCardProps = {
  schedule: IMemberScheduleEntry;
  member: IMemberDetails;
  isTimeUpdated?: boolean;
  isPositionUpdated?: boolean;
};

export function ShiftCard({
  schedule,
  member,
  isTimeUpdated,
  isPositionUpdated,
}: ShiftCardProps) {
  const { data: outlet } = useGetCurrentOutletDetails();
  const { permissions } = usePermissionsData();

  const { handleToggleModal, handleSetShiftDetails } =
    useWeeklyScheduleActions();
  const { border, bg } = getShiftCardStyle(schedule?.shift?.status);

  const handleOpenShiftDetails = () => {
    handleToggleModal('shiftDetails');
    handleSetShiftDetails({
      schedule,
      member: {
        id: member.id,
        fullName: `${member.first_name} ${member.middle_name || ''} ${member.last_name}`,
        photoUrl: member.photo_url,
      },
    });
  };

  // TODO: REMOVE ONCE BACKEND FIX ISSUE
  const isOvernightShift =
    schedule?.shift?.is_overnight ||
    differenceInCalendarDays(
      formatISOString({
        date: schedule?.end_time as string,
        formatOption: 'M/d/yyyy h:mm:ss a',
        timezone: outlet?.timezone,
      }),
      schedule?.date as string,
    ) > 0;

  return (
    <button
      className={cn(
        'my-1.5 flex w-full flex-col gap-y-2 dark:bg-sidebar-background/15 rounded border-l-2 p-2 shadow-md cursor-pointer',
        border,
        bg,
      )}
      type="button"
      onClick={handleOpenShiftDetails}
    >
      <div className="flex gap-x-1 flex-1 items-center">
        <MapPin strokeWidth={1} className="h-4 w-4 shrink-0" />
        <p className="text-[13px] whitespace-pre-wrap text-left">
          {formatAddress(schedule?.shift?.address)}
        </p>
      </div>

      <div className="flex items-center gap-x-1">
        <div className="flex gap-x-1 flex-1">
          <TimerIcon strokeWidth={1} className="h-4 w-4" />
          <div className="flex flex-col">
            <p className="text-[13px]">
              {`${formatISOString({
                date: schedule?.start_time,
                formatOption: 'h:mm a',
                timezone: outlet?.timezone,
              })} - ${formatISOString({
                date: schedule?.end_time,
                formatOption: 'h:mm a',
                timezone: outlet?.timezone,
              })}`}
            </p>
            {isOvernightShift && (
              <p className="text-left text-xs font-lexend text-warning">
                {`(Overnight shift)`}
              </p>
            )}
          </div>
        </div>
        {(isPositionUpdated || isTimeUpdated) && (
          <div className="flex gap-x-1">
            {isTimeUpdated && (
              <TimerIcon
                strokeWidth={2}
                className="h-4 w-4 text-sky-600 dark:text-sky-400"
              />
            )}
            {isPositionUpdated && (
              <Users
                strokeWidth={2}
                className="h-4 w-4  text-orange-600 dark:text-orange-400"
              />
            )}
          </div>
        )}
      </div>
      <div className="flex w-full items-center gap-x-1 justify-between">
        <MemberPosition
          className="text-left"
          positionId={schedule?.shift?.position?.position_id}
          positionCharge={schedule?.shift?.hourly_charge}
          isChargeVisible={permissions?.outlet?.positions_with_charges?.read}
        />
        <ShiftStatus
          className="text-right font-lexend text-[13px] uppercase whitespace-pre-wrap"
          shiftStatus={schedule?.shift?.status}
        />
      </div>
    </button>
  );
}
