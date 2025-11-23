import { Navigate, Outlet } from 'react-router';

import { appRoutes } from '@/app/config/app-routes';

export function WithRoutePolicyGuard({
  isPolicyValid,
}: {
  isPolicyValid: boolean | undefined;
}) {
  if (isPolicyValid) {
    return <Outlet />;
  }

  if (typeof isPolicyValid === 'undefined' || !isPolicyValid) {
    return <Navigate to={appRoutes.main.welcome} replace />;
  }
}
