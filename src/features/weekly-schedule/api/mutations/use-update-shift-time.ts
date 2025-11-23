import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IUpdateShiftTimePayload } from '@/api/clients/dto/shifts-dto';
import { shiftsApi } from '@/api/clients/shifts-api';
import { weeklyScheduleQueryKeys } from '@/features/weekly-schedule/api/queries/weekly-schedule-query-keys';
import { handleError } from '@/utils/handle-error';

function handleUpdateShiftTime(payload: IUpdateShiftTimePayload[]) {
  return shiftsApi.updateShiftTime(payload);
}

export function useUpdateShiftTime() {
  const queryClient = useQueryClient();

  return useMutation({
    onError(error) {
      toast.error(handleError(error));
    },
    onSuccess() {
      toast.success('Shift time is updated');
      queryClient.invalidateQueries({
        queryKey: weeklyScheduleQueryKeys.base,
      });
    },
    mutationFn: handleUpdateShiftTime,
  });
}
