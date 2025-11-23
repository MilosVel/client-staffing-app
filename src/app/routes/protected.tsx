import type { ReactElement } from 'react';
import { Navigate, useLocation } from 'react-router';

import { appRoutes } from '@/app/config/app-routes';
import { AppLoader } from '@/components/ui/spinner/app-loader';
import { useGetCurrentClient } from '@/features/auth/api/queries';
import { useAuthData } from '@/store';
import { checkIsUnauthorised } from '@/utils/handle-error';

type ProtectedRouteProps = {
  children: ReactElement;
};

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const location = useLocation();
  const { data, isLoading, error } = useGetCurrentClient();
  const { manager } = useAuthData();

  if (isLoading) {
    return <AppLoader />;
  }

  if (!data?.manager?.id && checkIsUnauthorised(error)) {
    return (
      <Navigate
        to={appRoutes.unauthorised}
        state={{
          path: location.pathname,
        }}
        replace
      />
    );
  }

  if (!manager?.id) {
    return (
      <Navigate
        to={appRoutes.auth.signin}
        state={{
          path: location.pathname,
        }}
        replace
      />
    );
  }

  return children;
}
