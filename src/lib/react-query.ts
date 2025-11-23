import type { DefaultOptions } from '@tanstack/react-query';

import { checkIsNetworkError, checkIsServerError } from '@/utils/handle-error';

export const queryConfig = {
  queries: {
    refetchOnWindowFocus: false,
    retry: 1,
    staleTime: 1000 * 60,
    throwOnError: (error) =>
      checkIsNetworkError(error) || checkIsServerError(error),
  },
} satisfies DefaultOptions;
