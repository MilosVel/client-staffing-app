import { useNavigate } from 'react-router';

import { appRoutes } from '@/app/config/app-routes';
import { Button } from '@/components/ui/button';
import { ResetStaffingRequestDialog } from '@/features/staffing-request/components/reset-staffing-request/reset-staffing-request-dialog';
import { useDisclosure } from '@/hooks';
import { useStaffingRequestActions } from '@/store';

type ResetStaffingRequestProps = {
  onResetForm: VoidFunction;
};

export function ResetStaffingRequest({
  onResetForm,
}: ResetStaffingRequestProps) {
  const { clearStaffingRequestStore } = useStaffingRequestActions();

  const navigate = useNavigate();
  const resetStaffingRequestModalActions = useDisclosure();

  const handleResetStore = () => {
    clearStaffingRequestStore();
    onResetForm();
    resetStaffingRequestModalActions.toggle();

    navigate(appRoutes.main.staffing, {
      replace: true,
    });
  };

  return (
    <>
      <Button
        variant="link"
        className="mx-0 px-0 mb-0 pb-0 mt-0 h-auto"
        onClick={resetStaffingRequestModalActions.open}
        type="button"
      >
        Reset and Start Over
      </Button>
      <ResetStaffingRequestDialog
        isOpen={resetStaffingRequestModalActions.isOpen}
        onOpenChange={resetStaffingRequestModalActions.toggle}
        onConfirm={handleResetStore}
      />
    </>
  );
}
