import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IUpdateShiftPositionPayload } from '@/api/clients/dto/shifts-dto';
import { shiftsApi } from '@/api/clients/shifts-api';
import { weeklyScheduleQueryKeys } from '@/features/weekly-schedule/api/queries/weekly-schedule-query-keys';

function handleUpdateShiftPosition(payload: IUpdateShiftPositionPayload) {
  return shiftsApi.updateShiftPosition(payload);
}

export function useUpdateShiftPosition() {
  const queryClient = useQueryClient();

  return useMutation({
    onError(error) {
      console.error(error);
      toast.error('Error updating shift position');
    },
    onSuccess() {
      toast.success('Shift position is updated');
      queryClient.invalidateQueries({
        queryKey: weeklyScheduleQueryKeys.base,
      });
    },
    mutationFn: handleUpdateShiftPosition,
  });
}
