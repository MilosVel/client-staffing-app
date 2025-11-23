import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IGetCustomChoiceMembersPayload } from '@/api/clients/dto/shifts-dto';
import { shiftsApi } from '@/api/clients/shifts-api';
import { checkIsUnauthorised } from '@/utils/handle-error';

function handleGetOpenShiftCharges({
  payload,
  positionId,
  shiftType,
}: {
  payload: IGetCustomChoiceMembersPayload;
  positionId: number;
  shiftType: string;
}) {
  return shiftsApi.getOpenShiftCharges({
    payload,
    positionId,
    shiftType,
  });
}

export function useGetOpenShiftCharges() {
  return useMutation({
    retry: 3,
    onError(error) {
      const isUnauthError = checkIsUnauthorised(error);

      if (isUnauthError) return;

      toast.error('Error fetching open shift charges');
    },
    mutationFn: handleGetOpenShiftCharges,
  });
}
