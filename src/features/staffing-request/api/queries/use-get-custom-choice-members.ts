import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IGetCustomChoiceMembersPayload } from '@/api/clients/dto/shifts-dto';
import { shiftsApi } from '@/api/clients/shifts-api';
import { checkIsUnauthorised } from '@/utils/handle-error';

function handleGetCustomChoiceMembers({
  payload,
  positionId,
  shiftType,
}: {
  payload: IGetCustomChoiceMembersPayload;
  positionId: number;
  shiftType: string;
}) {
  return shiftsApi.getCustomChoiceMembers({
    payload,
    positionId,
    shiftType,
  });
}

export function useGetCustomChoiceMembers() {
  return useMutation({
    retry: 3,
    onError(error) {
      const isUnauthError = checkIsUnauthorised(error);

      if (isUnauthError) return;

      toast.error('Members fetch error');
    },
    mutationFn: handleGetCustomChoiceMembers,
  });
}
