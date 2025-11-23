import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IDeleteOpenShiftPayload } from '@/api/clients/dto/shifts-dto';
import { shiftsApi } from '@/api/clients/shifts-api';
import { weeklyScheduleQueryKeys } from '@/features/weekly-schedule/api/queries/weekly-schedule-query-keys';

function handleRequestCancelOpenShift(payload: IDeleteOpenShiftPayload) {
  return shiftsApi.deleteOpenShifts({ payload });
}

export function useRequestCancelOpenShift() {
  const queryClient = useQueryClient();

  return useMutation({
    onError(error) {
      console.error(error);
      toast.error('Error requesting cancelation for this shift');
    },
    onSuccess() {
      toast.success('Cancel request is sent!');
      queryClient.invalidateQueries({
        queryKey: weeklyScheduleQueryKeys.base,
      });
    },
    mutationFn: handleRequestCancelOpenShift,
  });
}
