import type { IMemberPendingRequest } from '@/api/clients/dto/member-dto';

import { NotificationEmpty } from './notification-empty';
import { NotificationItem } from './notification-item';
import { NotificationsLoader } from './notifications-loader';

type NotificationsListProps = {
  data: IMemberPendingRequest[];
  notificationsCount: number;
  isLoading: boolean;
  onNotificationClick?: (notification: IMemberPendingRequest) => void;
};

export function NotificationsList({
  data,
  notificationsCount,
  isLoading,
  onNotificationClick,
}: NotificationsListProps) {
  if (isLoading) {
    return (
      <div className="divide-y">
        {Array.from({ length: 3 }).map((_, index) => (
          <NotificationsLoader key={index} />
        ))}
      </div>
    );
  }

  if (!notificationsCount) {
    return <NotificationEmpty />;
  }

  return (
    <div className="divide-y">
      {data.map((notification, index) => (
        <NotificationItem
          key={index}
          notification={notification}
          onClick={onNotificationClick}
        />
      ))}
    </div>
  );
}
