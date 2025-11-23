import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { companyApi } from '@/api/company/company-api';
import type {
  ISelectOutletPayload,
  ISigninResponse,
} from '@/api/company/dto/auth-dto';
import { authQueryKeys } from '@/features/auth/api/queries/auth-query-keys';
import { useAuthData } from '@/store';
import { handleError } from '@/utils/handle-error';

function handleSelectOutlet(
  data: ISelectOutletPayload,
): Promise<ISigninResponse> {
  return companyApi.selectOutlet(data);
}

export function useSelectOutlet({
  onSuccess,
}: {
  onSuccess: (data: ISigninResponse) => void;
}) {
  const { manager } = useAuthData();
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess(data) {
      queryClient.invalidateQueries({
        queryKey: authQueryKeys.currentClient(manager.id as number),
      });
      onSuccess(data);
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleSelectOutlet,
  });
}
