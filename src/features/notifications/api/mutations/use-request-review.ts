import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IRequestReviewPayload } from '@/api/clients/dto/member-dto';
import { memberApi } from '@/api/clients/member-api';
import { notificationsQueryKeys } from '@/features/notifications/api/queries/notifications-query-keys';
import { weeklyScheduleQueryKeys } from '@/features/weekly-schedule/api/queries/weekly-schedule-query-keys';
import { handleError } from '@/utils/handle-error';

function handleRequestReview(data: IRequestReviewPayload) {
  return memberApi.requestReview(data);
}

export function useRequestReview() {
  const queryClient = useQueryClient();

  return useMutation({
    onError(error) {
      toast.error(handleError(error));
    },
    onSuccess() {
      toast.success('Request is resolved');

      queryClient.invalidateQueries({
        queryKey: weeklyScheduleQueryKeys.base,
      });

      queryClient.invalidateQueries({
        queryKey: notificationsQueryKeys.base,
      });
    },
    mutationFn: handleRequestReview,
  });
}
