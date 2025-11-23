import { useQuery } from '@tanstack/react-query';

import { memberApi } from '@/api/clients/member-api';
import { notificationsQueryKeys } from '@/features/notifications/api/queries/notifications-query-keys';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { NOTIFICATIONS_REFETCH_INTERVAL } from '@/shared/constants';

function getPendingRequests(requestType: string) {
  return memberApi.getPendingRequests(requestType);
}

export function useGetPendingRequests({
  requestType,
}: {
  requestType: string;
}) {
  const { data: outlet } = useGetCurrentOutletDetails();

  return useQuery({
    queryKey: notificationsQueryKeys.pendingRequests(
      JSON.stringify({ requestType, outletId: outlet?.id }),
    ),
    queryFn: () => getPendingRequests(requestType),
    enabled: !!outlet?.id && !!requestType,
    refetchInterval: NOTIFICATIONS_REFETCH_INTERVAL,
  });
}
