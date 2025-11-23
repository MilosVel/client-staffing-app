import type { IMemberPendingRequest } from '@/api/clients/dto/member-dto';
import { WarningAlert } from '@/components/ui/alert/warning-alert';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { getShiftCardStyle, getShiftStatus } from '@/shared/utils';
import { formatAddress } from '@/utils/format-address';
import { formatISOString } from '@/utils/format-date';
import { cn } from '@/utils/theme';

type NotificationDetailsProps = {
  notification: IMemberPendingRequest | null;
};

export function NotificationDetails({
  notification,
}: NotificationDetailsProps) {
  const { data: outlet } = useGetCurrentOutletDetails();

  if (!notification) return <></>;

  const shiftStatusText = getShiftStatus(notification.shift.status);
  const { text } = getShiftCardStyle(notification.shift.status);

  return (
    <div>
      <p className="mb-4">
        Can you confirm that member {notification.member.first_name}{' '}
        {notification.member.last_name}{' '}
        <span className="font-semibold">has not</span> used break on shift?
      </p>
      <div className="space-y-2">
        <p>
          <span className="font-lexend">Shift status: </span>
          <span className={cn(text)}>{shiftStatusText}</span>
        </p>
        <p>
          <span className="font-lexend">Shift time: </span>
          <span>
            {formatISOString({
              date: notification.shift.start_time,
              formatOption: 'h:mm a',
              timezone: outlet?.timezone,
            })}{' '}
            -{' '}
            {formatISOString({
              date: notification.shift.end_time,
              formatOption: 'h:mm a',
              timezone: outlet?.timezone,
            })}
          </span>
        </p>
        {notification.shift.is_overnight && (
          <WarningAlert content={<p>Overnight shift!</p>} />
        )}
        <p>
          <span className="font-lexend">Shift address: </span>
          <span>{formatAddress(notification.shift.address)}</span>
        </p>
      </div>
    </div>
  );
}
