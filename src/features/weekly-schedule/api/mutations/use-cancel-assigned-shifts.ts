import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { ICancelAssignedShiftsPayload } from '@/api/clients/dto/shifts-dto';
import { shiftsApi } from '@/api/clients/shifts-api';
import { weeklyScheduleQueryKeys } from '@/features/weekly-schedule/api/queries/weekly-schedule-query-keys';

function handleCancelAssignedShifts(shifts: ICancelAssignedShiftsPayload) {
  return shiftsApi.cancelAssignedShifts({ shifts });
}

export function useCancelAssignedShifts() {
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
    mutationFn: handleCancelAssignedShifts,
  });
}
