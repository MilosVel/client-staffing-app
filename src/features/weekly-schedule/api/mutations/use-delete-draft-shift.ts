import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IDeleteDraftShiftPayload } from '@/api/clients/dto/shifts-dto';
import { shiftsApi } from '@/api/clients/shifts-api';
import { weeklyScheduleQueryKeys } from '@/features/weekly-schedule/api/queries/weekly-schedule-query-keys';

function handleDeleteDraftShift(shifts: IDeleteDraftShiftPayload[]) {
  return shiftsApi.deleteDraftShift({ shifts });
}

export function useDeleteDraftShift() {
  const queryClient = useQueryClient();

  return useMutation({
    onError(error) {
      console.error(error);
      toast.error('Error deleting draft');
    },
    onSuccess() {
      toast.success('Draft is deleted');
      queryClient.invalidateQueries({
        queryKey: weeklyScheduleQueryKeys.base,
      });
    },
    mutationFn: handleDeleteDraftShift,
  });
}
