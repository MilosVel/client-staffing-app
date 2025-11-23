import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { ICreateStaffingRequestPayload } from '@/api/clients/dto/shifts-dto';
import { shiftsApi } from '@/api/clients/shifts-api';
import { weeklyScheduleQueryKeys } from '@/features/weekly-schedule/api/queries/weekly-schedule-query-keys';

function handleCreateStaffingRequest(data: ICreateStaffingRequestPayload) {
  return shiftsApi.createStaffingRequest(data);
}

export function useCreateStaffingRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    onError(error) {
      console.error(error);
      toast.error('Staffing request error');
    },
    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: weeklyScheduleQueryKeys.base,
      });
    },
    mutationFn: handleCreateStaffingRequest,
  });
}
