import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { ICancelShiftPayload } from '@/api/clients/dto/shifts-dto';
import { shiftsApi } from '@/api/clients/shifts-api';
import { weeklyScheduleQueryKeys } from '@/features/weekly-schedule/api/queries/weekly-schedule-query-keys';

function handleCancelShift(shifts: ICancelShiftPayload[]) {
  return shiftsApi.cancelShift({ shifts });
}

export function useCancelShift() {
  const queryClient = useQueryClient();

  return useMutation({
    onError(error) {
      console.error(error);
      toast.error('Error canceling shift');
    },
    onSuccess() {
      toast.success('Shift is canceled');
      queryClient.invalidateQueries({
        queryKey: weeklyScheduleQueryKeys.base,
      });
    },
    mutationFn: handleCancelShift,
  });
}
