import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { shiftsApi } from '@/api/clients/shifts-api';
import { weeklyScheduleQueryKeys } from '@/features/weekly-schedule/api/queries/weekly-schedule-query-keys';

function handlePublishDraftShift(shiftIds: number[]) {
  return shiftsApi.publishDraftShift({ shiftIds });
}

export function usePublishDraftShift() {
  const queryClient = useQueryClient();

  return useMutation({
    onError(error) {
      console.error(error);
      toast.error('Error publishing shift');
    },
    onSuccess() {
      toast.success('Shift is published');
      queryClient.invalidateQueries({
        queryKey: weeklyScheduleQueryKeys.base,
      });
    },
    mutationFn: handlePublishDraftShift,
  });
}
