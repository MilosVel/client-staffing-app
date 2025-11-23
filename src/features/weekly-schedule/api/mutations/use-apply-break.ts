import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IApplyBreakPayload } from '@/api/clients/dto/shifts-dto';
import { shiftsApi } from '@/api/clients/shifts-api';
import { weeklyScheduleQueryKeys } from '@/features/weekly-schedule/api/queries/weekly-schedule-query-keys';
import { handleError } from '@/utils/handle-error';

function handleApplyBreak(payload: IApplyBreakPayload) {
  return shiftsApi.applyBreak(payload);
}

export function useApplyBreak() {
  const queryClient = useQueryClient();

  return useMutation({
    onError(error) {
      toast.error(handleError(error));
    },
    onSuccess() {
      toast.success('Break settings successfully updated');
      queryClient.invalidateQueries({
        queryKey: weeklyScheduleQueryKeys.base,
      });
    },
    mutationFn: handleApplyBreak,
  });
}
