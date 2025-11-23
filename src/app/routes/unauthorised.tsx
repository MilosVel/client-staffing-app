import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';

import { appRoutes } from '@/app/config/app-routes';
import { Button } from '@/components/ui/button';
import { clearStore } from '@/store';

export function UnauthorisedRoute() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const handleNavigateToSignIn = () => {
    clearStore();
    navigate(appRoutes.auth.signin);
    queryClient.removeQueries();
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-xl font-bold mb-2 font-lexend">Access Denied</h1>
      <p className="text-foreground mb-4">
        You do not have permission to access this page.
      </p>
      <Button onClick={handleNavigateToSignIn}>Back to home</Button>
    </div>
  );
}
