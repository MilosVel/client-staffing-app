import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';

import { appRoutes } from '@/app/config/app-routes';
import { clearStore } from '@/store/utils';

export function useSignout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const handleSignout = () => {
    clearStore();
    navigate(appRoutes.auth.signin, { replace: true });
    queryClient.removeQueries();
  };

  return {
    handleSignout,
  };
}
