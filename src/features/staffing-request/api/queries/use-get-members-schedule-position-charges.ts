import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IGetMembersSchedulePositionChargesPayload } from '@/api/clients/dto/member-dto';
import { membersApi } from '@/api/clients/members-api';
import { checkIsUnauthorised } from '@/utils/handle-error';

function handleGetMembersSchedulePositionCharges(
  payload: IGetMembersSchedulePositionChargesPayload,
) {
  return membersApi.getMembersSchedulePositionCharges(payload);
}

export function useGetMembersSchedulePositionCharges() {
  return useMutation({
    retry: 3,
    onError(error) {
      const isUnauthError = checkIsUnauthorised(error);

      if (isUnauthError) return;

      toast.error('Error fetching members charges');
    },
    mutationFn: handleGetMembersSchedulePositionCharges,
  });
}
