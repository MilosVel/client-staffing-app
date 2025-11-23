import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { IValidateAddressPayload } from '@/api/external/dto/external-dto';
import { externalApi } from '@/api/external/external-api';
import { handleError } from '@/utils/handle-error';

function handleValidateAddress(data: IValidateAddressPayload) {
  return externalApi.validateAddress(data);
}

export function useValidateAddress() {
  return useMutation({
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleValidateAddress,
  });
}
