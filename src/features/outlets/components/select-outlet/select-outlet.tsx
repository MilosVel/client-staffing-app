import { useNavigate } from 'react-router';

import type { IOutlet } from '@/api/company/dto/auth-dto';
import { appRoutes } from '@/app/config/app-routes';
import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';
import { useSelectOutlet } from '@/features/auth/api/mutations';
import { useDisclosure } from '@/hooks';
import {
  useAuthActions,
  usePermissionsActions,
  useTokenActions,
} from '@/store';
import { sessionStorageUtils } from '@/utils/session-storage';

type SelectOutletProps = {
  outletId: number;
  outletName: string;
  triggerButton: React.ReactNode;
};

export const SelectOutlet = ({
  outletId,
  outletName,
  triggerButton,
}: SelectOutletProps) => {
  const navigate = useNavigate();

  const { isOpen, toggle } = useDisclosure();
  const { setOutlet, setManager, setPermissions } = useAuthActions();
  const { setToken } = useTokenActions();
  const { mapPermissionsToGroup } = usePermissionsActions();

  const { mutate, isPending } = useSelectOutlet({
    onSuccess: (data) => {
      setOutlet(data.outlet as IOutlet);
      setManager(data.manager);
      setPermissions(data.permissions);
      mapPermissionsToGroup(data.permissions);
      setToken({
        accessToken: data.access_token,
        refreshToken: data.refresh_token,
      });
      navigate(appRoutes.main.welcome);
      sessionStorageUtils.clear();
      toggle();
    },
  });

  return (
    <ConfirmationDialog
      isOpen={isOpen}
      onOpenChange={toggle}
      icon="info"
      title="Select Outlet"
      body={`Are you sure you want to select ${outletName}?`}
      triggerButton={triggerButton}
      confirmButton={
        <Button
          isLoading={isPending}
          disabled={isPending}
          type="button"
          variant="default"
          onClick={() => mutate({ outlet_id: outletId })}
        >
          Select outlet
        </Button>
      }
    />
  );
};
