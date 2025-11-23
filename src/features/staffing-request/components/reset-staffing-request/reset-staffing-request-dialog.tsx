import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';

type ResetStaffingRequestDialogProps = {
  isOpen: boolean;
  onOpenChange: VoidFunction;
  onConfirm: VoidFunction;
};

export const ResetStaffingRequestDialog = ({
  isOpen,
  onOpenChange,
  onConfirm,
}: ResetStaffingRequestDialogProps) => {
  return (
    <ConfirmationDialog
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      icon="danger"
      title="Confirm Staffing Request Reset"
      body={
        <p>
          Are You sure You want to delete all data from current Staffing request
          and start over?
        </p>
      }
      cancelButtonText="Cancel"
      confirmButton={
        <Button onClick={onConfirm} variant="destructive">
          Confirm
        </Button>
      }
    />
  );
};
