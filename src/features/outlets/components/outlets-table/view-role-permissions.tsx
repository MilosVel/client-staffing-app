import type { IRole } from '@/api/company/dto/auth-dto';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import {
  useGetPermissionsModes,
  useGetRolePermissions,
} from '@/features/outlets/api/queries';
import { PermissionsWithModes } from '@/features/outlets/components/permissions-with-modes/permissions-with-modes';
import { useDisclosure } from '@/hooks';
import { convertUppercaseToCapitalize } from '@/utils/common';

type ViewRolePermissionsProps = {
  triggerButton: React.ReactNode;
  outletId: number;
  role: IRole;
};

export function ViewRolePermissions({
  triggerButton,
  outletId,
  role,
}: ViewRolePermissionsProps) {
  const { toggle, isOpen } = useDisclosure();

  const { data: rolePermissions, isLoading } = useGetRolePermissions({
    roleId: role.id as number,
    isEnabled: isOpen && !!outletId,
  });

  const { data: permissionsModes = [] } = useGetPermissionsModes();

  const permissionModes = permissionsModes?.map((item) => item.name);
  return (
    <CommonDialog
      title={`${convertUppercaseToCapitalize(role.name)} permissions`}
      triggerButton={triggerButton}
      closeButtonText="Close"
      isOpen={!isLoading && isOpen}
      onOpenChange={toggle}
      withCloseButton
      className="max-w-2xl"
      content={
        <PermissionsWithModes
          rolePermisisonsList={rolePermissions ?? []}
          permissionModesList={permissionModes ?? []}
          isLoading={isLoading}
        />
      }
    />
  );
}
