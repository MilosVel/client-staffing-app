import {
  QueryCache,
  QueryClient,
  QueryClientProvider,
  QueryErrorResetBoundary,
} from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { toast } from 'sonner';

import { GlobalError } from '@/components/error/global-error';
import { Toaster } from '@/components/ui/toast';
import { queryConfig } from '@/lib/react-query';
import {
  checkIsNetworkError,
  checkIsUnauthorised,
  handleError,
} from '@/utils/handle-error';

type AppProviderProps = {
  children: React.ReactNode;
};

export function AppProvider({ children }: AppProviderProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: queryConfig,
        queryCache: new QueryCache({
          onError: (error, query) => {
            if (checkIsNetworkError(error) || checkIsUnauthorised(error)) {
              return;
            }

            if (query?.meta?.errorMessage) {
              toast.error(query.meta.errorMessage as string);
            } else {
              const errorMessage = handleError(error);
              toast.error(errorMessage);
            }
          },
        }),
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      {import.meta.env.DEV && <ReactQueryDevtools />}

      <QueryErrorResetBoundary>
        {({ reset }) => (
          <ErrorBoundary onReset={reset} fallbackRender={GlobalError}>
            {children}
          </ErrorBoundary>
        )}
      </QueryErrorResetBoundary>

      <Toaster
        position="top-right"
        richColors
        duration={1500}
        visibleToasts={1}
      />
    </QueryClientProvider>
  );
}
