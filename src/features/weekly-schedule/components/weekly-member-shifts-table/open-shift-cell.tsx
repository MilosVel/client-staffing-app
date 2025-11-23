import { isBefore, isToday } from 'date-fns';
import { memo, useCallback } from 'react';

import type { IWeeklyOpenShift } from '@/api/clients/dto/shifts-dto';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { TableCell } from '@/components/ui/table/table';
import { AddShiftButton } from '@/features/weekly-schedule/components/weekly-member-shifts-table/add-shift-button';
import { EmptyOpenShiftCell } from '@/features/weekly-schedule/components/weekly-member-shifts-table/empty-open-shift-cell';
import { ManageOpenShiftCell } from '@/features/weekly-schedule/components/weekly-member-shifts-table/manage-open-shift-cell';
import { ViewOpenShiftCell } from '@/features/weekly-schedule/components/weekly-member-shifts-table/view-open-shift-cell';
import { useShiftActions } from '@/features/weekly-schedule/hooks';
import { usePermissionsData, useWeeklyScheduleActions } from '@/store';
import { cn } from '@/utils/theme';

type OpenShiftCellProps = {
  formatted: string;
  openShifts: IWeeklyOpenShift[];
  todayInOutletTimezone: string;
};

export const OpenShiftCell = memo(
  ({ formatted, openShifts, todayInOutletTimezone }: OpenShiftCellProps) => {
    const { permissions } = usePermissionsData();
    const { handleToggleModal, handleSetOpenShiftDetails } =
      useWeeklyScheduleActions();
    const { handleAddOpenShift } = useShiftActions();

    const openShift = openShifts.find((shift) => shift.date === formatted);
    const isDateInPast =
      isBefore(formatted, todayInOutletTimezone) && !isToday(formatted);
    const canAddShift =
      !isDateInPast && permissions?.outlet_shifts?.staffing_request?.write;

    const onAddShift = useCallback(
      () => handleAddOpenShift(formatted)(),
      [handleAddOpenShift, formatted],
    );

    const onManageShift = useCallback(() => {
      if (openShift) {
        handleToggleModal('openShift');
        handleSetOpenShiftDetails({
          date: openShift.date,
          isSelectedDateInPast: isDateInPast,
          numberOfOpenShifts: openShift.number_of_shifts,
        });
      }
    }, [openShift, handleToggleModal, handleSetOpenShiftDetails, isDateInPast]);

    return (
      <TableCell
        className={cn(
          'h-auto border-r border-border p-3 text-center last:border-r-0',
          {
            'bg-muted/40': isToday(formatted),
          },
        )}
      >
        {!openShift && <EmptyOpenShiftCell />}

        {openShift && isDateInPast && (
          <ViewOpenShiftCell
            openShift={openShift}
            onViewShift={onManageShift}
          />
        )}

        {openShift && !isDateInPast && (
          <WithContentPolicyGuard isPolicyValid={canAddShift}>
            <ManageOpenShiftCell
              openShift={openShift}
              onManageShift={onManageShift}
            />
          </WithContentPolicyGuard>
        )}

        <div className="my-2">
          <WithContentPolicyGuard isPolicyValid={canAddShift}>
            <AddShiftButton title="Add open shift" onClick={onAddShift} />
          </WithContentPolicyGuard>
        </div>
      </TableCell>
    );
  },
);

OpenShiftCell.displayName = 'OpenShiftCell';
