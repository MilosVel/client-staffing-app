import { isBefore, isSameDay, isToday } from 'date-fns';
import { Fragment, memo } from 'react';

import type { IMemberScheduleItem } from '@/api/clients/dto/shifts-dto';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { TableCell } from '@/components/ui/table/table';
import { AddShiftButton } from '@/features/weekly-schedule/components/weekly-member-shifts-table/add-shift-button';
import { MemberSchedules } from '@/features/weekly-schedule/components/weekly-member-shifts-table/member-schedules';
import { MemberUnavailability } from '@/features/weekly-schedule/components/weekly-member-shifts-table/member-unavailability';
import { ShiftActions } from '@/features/weekly-schedule/components/weekly-member-shifts-table/shift-actions';
import { ShiftCard } from '@/features/weekly-schedule/components/weekly-member-shifts-table/shift-card';
import { useShiftActions } from '@/features/weekly-schedule/hooks';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { OCCUPATION_TYPE, SHIFT_STATE } from '@/shared/constants';
import { usePermissionsData } from '@/store';
import { formatDateToUTC, formatISOString } from '@/utils/format-date';
import { cn } from '@/utils/theme';

type ShiftCellProps = {
  date: string;
  memberScheduleItem: IMemberScheduleItem;
};

function ShiftCellComponent({ date, memberScheduleItem }: ShiftCellProps) {
  const { permissions } = usePermissionsData();

  const { data: outlet } = useGetCurrentOutletDetails();

  const {
    handleAddShift,
    handlePublishDraftShift,
    handleOpenDeleteDraftShiftModal,
    handleOpenCancelShiftModal,
    handleOpenUpdateShiftTimeModal,
    handleOpenUpdateShiftPositionModal,
    handleApplyBreakModal,
  } = useShiftActions();

  const todayInUtcDate = formatDateToUTC(new Date(), 'UTC');
  const todayInOutletTimezone = formatISOString({
    date: todayInUtcDate,
    formatOption: 'yyyy-MM-dd',
    timezone: outlet?.timezone,
  });

  const memberSchedules = memberScheduleItem?.schedules?.filter((item) =>
    isSameDay(item?.date, date),
  );

  const { schedulesForClient, schedulesForOtherClients } =
    memberSchedules.reduce(
      (acc, shift) => {
        if (shift.another_client) {
          acc.schedulesForOtherClients.push(shift);
        } else {
          acc.schedulesForClient.push(shift);
        }
        return acc;
      },
      { schedulesForClient: [], schedulesForOtherClients: [] } as {
        schedulesForClient: typeof memberSchedules;
        schedulesForOtherClients: typeof memberSchedules;
      },
    );

  const isDateInPast = isBefore(date, todayInOutletTimezone) && !isToday(date);

  const renderedClientSchedules = schedulesForClient.map((schedule) => {
    const isShiftActionVisible =
      (!isDateInPast &&
        (schedule?.shift?.status === SHIFT_STATE.DRAFT_OPEN ||
          schedule?.shift?.status === SHIFT_STATE.DRAFT_ASSIGNED ||
          schedule?.shift?.status === SHIFT_STATE.ASSIGNED ||
          schedule?.shift?.status === SHIFT_STATE.ACCEPTED)) ||
      schedule?.shift?.status === SHIFT_STATE.COMPLETED;

    if (schedule.occupation_type === OCCUPATION_TYPE.TIME_OFF) {
      return <MemberUnavailability key={schedule.id} entry={schedule} />;
    }

    return (
      <Fragment key={schedule.shift_id}>
        <ShiftActions
          isShiftActionVisible={isShiftActionVisible}
          onPublish={handlePublishDraftShift(schedule.shift_id)}
          onDelete={handleOpenDeleteDraftShiftModal(schedule.shift_id)}
          onCancel={handleOpenCancelShiftModal(schedule.shift_id)}
          onUpdateShiftTime={handleOpenUpdateShiftTimeModal({
            id: schedule.shift_id,
            startTime: schedule.start_time,
            endTime: schedule.end_time,
            entries: memberSchedules,
            allEntries: memberScheduleItem?.schedules,
            date,
          })}
          onUpdateShiftPosition={handleOpenUpdateShiftPositionModal({
            id: schedule.shift_id,
            member: memberScheduleItem.member,
            date,
            position_id: schedule?.shift?.position?.position_id,
          })}
          onApplyBreak={handleApplyBreakModal({
            shift_id: schedule.shift_id,
          })}
          shiftStatus={schedule.shift.status}
          shiftType={schedule.shift.type}
          breakType={schedule.shift.break_type}
        >
          <ShiftCard
            schedule={schedule}
            member={memberScheduleItem.member}
            isPositionUpdated={schedule.shift.position_changed}
            isTimeUpdated={schedule.shift.time_updated}
          />
        </ShiftActions>
      </Fragment>
    );
  });

  const renderedSchedulesForOtherClients = schedulesForOtherClients?.map(
    (schedule, scheduleIndex) => (
      <MemberSchedules
        memberSchedule={schedule}
        scheduleIndex={scheduleIndex}
        key={schedule.shift_id}
        isDateInPast={isDateInPast}
        onAddShift={handleAddShift(
          date,
          memberScheduleItem.member,
          memberSchedules,
          memberScheduleItem?.schedules,
        )}
      />
    ),
  );

  return (
    <TableCell
      className={cn(
        'border-r border-border p-0.5 px-2 text-center last:border-r-0 hover:bg-muted dark:hover:bg-muted/80',
        {
          'bg-muted/40 hover:bg-muted dark:hover:bg-muted/80': isToday(date),
        },
      )}
    >
      {renderedClientSchedules}

      {memberSchedules?.length === 0 && !isDateInPast ? (
        <WithContentPolicyGuard
          isPolicyValid={permissions?.outlet_shifts?.staffing_request?.write}
        >
          <AddShiftButton
            onClick={handleAddShift(
              date,
              memberScheduleItem.member,
              memberSchedules,
              memberScheduleItem?.schedules,
            )}
          />
        </WithContentPolicyGuard>
      ) : (
        <>
          {schedulesForOtherClients?.length === 0 && !isDateInPast ? (
            <WithContentPolicyGuard
              isPolicyValid={
                permissions?.outlet_shifts?.staffing_request?.write
              }
            >
              <AddShiftButton
                onClick={handleAddShift(
                  date,
                  memberScheduleItem.member,
                  memberSchedules,
                  memberScheduleItem?.schedules,
                )}
              />
            </WithContentPolicyGuard>
          ) : (
            renderedSchedulesForOtherClients
          )}
        </>
      )}
    </TableCell>
  );
}

export const ShiftCell = memo(ShiftCellComponent);
