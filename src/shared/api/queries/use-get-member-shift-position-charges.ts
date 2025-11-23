import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IGetMembersShiftPositionChargesPayload } from '@/api/clients/dto/member-dto';
import { membersApi } from '@/api/clients/members-api';
import { checkIsUnauthorised } from '@/utils/handle-error';

function handleGetMemberShiftPositionCharges({
  payload,
}: {
  payload: IGetMembersShiftPositionChargesPayload;
}) {
  return membersApi.getMembersShiftPositionCharges(payload);
}

export function useGetMemberShiftPositionCharges() {
  return useMutation({
    retry: 3,
    onError(error) {
      const isUnauthError = checkIsUnauthorised(error);

      if (isUnauthError) return;

      toast.error('Error fetching open shift charges');
    },
    mutationFn: handleGetMemberShiftPositionCharges,
  });
}
