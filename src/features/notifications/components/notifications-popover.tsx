import { Bell } from 'lucide-react';
import { useEffect, useState } from 'react';

import type { IMemberPendingRequest } from '@/api/clients/dto/member-dto';
import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useRequestReview } from '@/features/notifications/api/mutations';
import { useGetPendingRequests } from '@/features/notifications/api/queries';
import { getNotificationStatusText } from '@/features/notifications/utils/get-notification-status-text';
import { useApplyBreak } from '@/features/weekly-schedule/api/mutations/use-apply-break';
import { useDisclosure } from '@/hooks';
import { NOTIFICATIONS_BADGE_LIMIT, REQUEST_TYPE } from '@/shared/constants';
import { usePermissionsData } from '@/store';

import { NotificationDetails } from './notification-details';
import { NotificationsList } from './notifications-list';

export function NotificationsPopover() {
  const { permissions } = usePermissionsData();

  const hasWriteNotificationAccess =
    permissions?.global?.member_request?.write &&
    permissions?.outlet?.outlet_profile?.read &&
    permissions?.shift?.set_break?.write;

  const { data = [], isFetching: isLoading } = useGetPendingRequests({
    requestType: REQUEST_TYPE.UNUSED_BREAK,
  });

  const [selectedNotification, setSelectedNotification] =
    useState<IMemberPendingRequest | null>(null);

  const notificationPopoverActions = useDisclosure();
  const notificationDetailsModalActions = useDisclosure();

  const { mutate: handleSetBreakManually, isPending: isResolvingBreak } =
    useApplyBreak();

  const { mutate: handleRequestReview, isPending: isRequestingReview } =
    useRequestReview();

  useEffect(() => {
    if (isLoading && notificationDetailsModalActions.isOpen) {
      const selectedNotificationStillExists =
        selectedNotification &&
        data.some(
          (notification) => notification.id === selectedNotification.id,
        );

      if (!selectedNotificationStillExists) {
        notificationDetailsModalActions.close();
        setSelectedNotification(null);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notificationDetailsModalActions.isOpen, isLoading, data]);

  const handleSelectNotification = async (
    notification: IMemberPendingRequest,
  ) => {
    setSelectedNotification(notification);
    notificationDetailsModalActions.open();
  };

  const handleApproveUnusedRequest = () => {
    handleSetBreakManually(
      {
        apply_break: false,
        shift_id: selectedNotification?.shift_id as number,
        reason: 'Break removed by manager.',
      },
      {
        onSuccess: () => {
          handleRequestReview(
            {
              approved: true,
              request_id: selectedNotification?.id as number,
            },
            {
              onSuccess: notificationDetailsModalActions.close,
            },
          );
        },
      },
    );
  };

  const handleDenyUnusedRequest = () => {
    handleSetBreakManually(
      {
        apply_break: true,
        shift_id: selectedNotification?.shift_id as number,
        reason: 'Break applied by manager.',
      },
      {
        onSuccess: () => {
          handleRequestReview(
            {
              approved: false,
              request_id: selectedNotification?.id as number,
            },
            {
              onSuccess: notificationDetailsModalActions.close,
            },
          );
        },
      },
    );
  };

  const handleOpenChangeNotificationPopover = (_open: boolean) => {
    if (!notificationDetailsModalActions.isOpen) {
      notificationPopoverActions.toggle();
    }
  };

  const notificationsCount = data.length;
  const isResolvingUnpaidRequest = isResolvingBreak || isRequestingReview;
  const notificationBadgeText =
    notificationsCount > NOTIFICATIONS_BADGE_LIMIT
      ? `${NOTIFICATIONS_BADGE_LIMIT}+`
      : notificationsCount;

  return (
    <>
      <Popover
        open={notificationPopoverActions.isOpen}
        onOpenChange={handleOpenChangeNotificationPopover}
        modal
      >
        <PopoverTrigger asChild>
          <Button
            role="combobox"
            variant="ghost"
            size="icon"
            className="relative h-[34px] w-[34px] shadow-sm backdrop-blur-md md:h-10 md:w-10 dark:bg-sidebar-background/15"
          >
            <Bell className="size-5" strokeWidth={1.2} />
            {!!notificationsCount && (
              <div className="absolute -top-0.5 -right-0.5">
                <div className="relative flex h-4 min-w-[16px] items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-medium text-white ring-1 ring-background">
                  {notificationBadgeText}
                </div>
              </div>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="p-0 w-96" align="end">
          <div className="flex flex-col max-h-[60dvh]">
            <div className="flex items-center justify-between border-b px-4 py-3.5">
              <h3 className="font-lexend">Notifications</h3>
              <p className="text-sm text-muted-foreground">
                {getNotificationStatusText(notificationsCount)}
              </p>
            </div>

            <div className="overflow-y-auto">
              <NotificationsList
                data={data}
                notificationsCount={notificationsCount}
                isLoading={isLoading}
                onNotificationClick={
                  hasWriteNotificationAccess
                    ? handleSelectNotification
                    : undefined
                }
              />
            </div>
          </div>
        </PopoverContent>
      </Popover>

      <ConfirmationDialog
        isOpen={notificationDetailsModalActions.isOpen}
        onOpenChange={notificationDetailsModalActions.toggle}
        icon="info"
        title="Confirm Unused Break"
        body={<NotificationDetails notification={selectedNotification} />}
        cancelButtonText="Deny"
        onCancelButtonClick={handleDenyUnusedRequest}
        isCancelButtonDisabled={isResolvingUnpaidRequest}
        confirmButton={
          <Button
            onClick={handleApproveUnusedRequest}
            variant="default"
            disabled={isResolvingUnpaidRequest}
          >
            Confirm
          </Button>
        }
      />
    </>
  );
}
