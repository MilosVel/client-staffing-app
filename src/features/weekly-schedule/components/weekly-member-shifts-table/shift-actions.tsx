import {
  CircleCheck,
  Coffee,
  SquareMinus,
  TimerIcon,
  Trash,
  Users,
} from 'lucide-react';
import { Fragment } from 'react';

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/components/ui/context-menu/context-menu';
import { SHIFT_STATE } from '@/shared/constants';
import { BREAK_TYPE, SHIFT_TYPE } from '@/shared/constants/shift';
import type { PermissionsGroups } from '@/store/permissions/initial-state';
import { usePermissionsData } from '@/store/permissions/permissions-store';
import { cn } from '@/utils/theme';

type ShiftActionsProps = {
  isShiftActionVisible: boolean;
  shiftStatus: string;
  children: React.ReactNode;
  onPublish: VoidFunction;
  onDelete: VoidFunction;
  onCancel: VoidFunction;
  onUpdateShiftTime: VoidFunction;
  onUpdateShiftPosition: VoidFunction;
  onApplyBreak: VoidFunction;
  shiftType: string;
  breakType: string;
};

type ShiftAction = {
  label: string;
  icon: React.JSX.Element;
  onClick: VoidFunction;
  className?: string;
  iconClassName?: string;
  showForStates: string[];
  checkPolicy: (permissions: PermissionsGroups) => boolean;
};

export function ShiftActions({
  children,
  shiftStatus,
  onPublish,
  onDelete,
  onCancel,
  onUpdateShiftTime,
  onUpdateShiftPosition,
  isShiftActionVisible,
  onApplyBreak,
  shiftType,
  breakType,
}: ShiftActionsProps) {
  const { permissions } = usePermissionsData();

  const actionsList: ShiftAction[] = [
    {
      label: 'Publish draft',
      icon: <CircleCheck className="size-4" />,
      onClick: onPublish,
      showForStates: [SHIFT_STATE.DRAFT_ASSIGNED, SHIFT_STATE.DRAFT_OPEN],
      checkPolicy: (permissions: PermissionsGroups) =>
        permissions?.outlet_shifts?.publish_shifts?.write,
    },
    {
      label: 'Delete draft',
      icon: <Trash className="size-4 text-red-600 dark:text-red-800" />,
      className: 'text-red-600 dark:text-red-800',
      onClick: onDelete,
      showForStates: [SHIFT_STATE.DRAFT_ASSIGNED, SHIFT_STATE.DRAFT_OPEN],
      checkPolicy: (permissions: PermissionsGroups) =>
        permissions?.shift?.delete_shift?.delete,
    },
    {
      label: 'Update time',
      icon: <TimerIcon className="size-4 text-blue-600 dark:text-blue-800" />,
      onClick: onUpdateShiftTime,
      showForStates: [
        SHIFT_STATE.DRAFT_ASSIGNED,
        SHIFT_STATE.DRAFT_OPEN,
        SHIFT_STATE.ASSIGNED,
        SHIFT_STATE.ACCEPTED,
      ],
      checkPolicy: (permissions: PermissionsGroups) =>
        permissions?.shift?.update_time?.write,
    },
    {
      label: 'Cancel shift',
      icon: <SquareMinus className="size-4 text-red-600 dark:text-red-800" />,
      onClick: onCancel,
      showForStates: [SHIFT_STATE.ASSIGNED],
      checkPolicy: (permissions: PermissionsGroups) =>
        permissions?.shift?.cancel_shift?.write,
    },
    {
      label: 'Update position',
      icon: <Users className="size-4 text-orange-600 dark:text-orange-800" />,
      onClick: onUpdateShiftPosition,
      showForStates: [
        SHIFT_STATE.DRAFT_ASSIGNED,
        SHIFT_STATE.DRAFT_OPEN,
        SHIFT_STATE.ASSIGNED,
      ],
      checkPolicy: (permissions: PermissionsGroups) =>
        permissions?.shift?.member_position?.write,
    },
  ];

  if (
    breakType === BREAK_TYPE.FIXED &&
    (shiftType === SHIFT_TYPE.SPECIAL || shiftType === SHIFT_TYPE.REGULAR)
  ) {
    actionsList.push({
      label: 'Apply break',
      icon: <Coffee className="size-4 text-orange-600 dark:text-orange-800" />,
      onClick: onApplyBreak,
      showForStates: [
        SHIFT_STATE.DRAFT_ASSIGNED,
        SHIFT_STATE.DRAFT_OPEN,
        SHIFT_STATE.ASSIGNED,
        SHIFT_STATE.COMPLETED,
      ],
      checkPolicy: (permissions: PermissionsGroups) =>
        permissions?.shift?.set_break?.write,
    });
  }

  const visibleActions = isShiftActionVisible
    ? actionsList.filter(
        (action) =>
          action.showForStates.includes(shiftStatus) &&
          action.checkPolicy(permissions),
      )
    : [];

  return (
    <ContextMenu>
      <ContextMenuTrigger>{children}</ContextMenuTrigger>
      <ContextMenuContent className="w-40">
        {visibleActions.length > 0 ? (
          visibleActions.map((action, index) => (
            <Fragment key={action.label}>
              <ContextMenuItem
                onClick={action.onClick}
                className={cn(action.className)}
              >
                {action.label}
                <ContextMenuShortcut>{action.icon}</ContextMenuShortcut>
              </ContextMenuItem>
              {index < visibleActions.length - 1 && <ContextMenuSeparator />}
            </Fragment>
          ))
        ) : (
          <ContextMenuItem disabled>No action available</ContextMenuItem>
        )}
      </ContextMenuContent>
    </ContextMenu>
  );
}
