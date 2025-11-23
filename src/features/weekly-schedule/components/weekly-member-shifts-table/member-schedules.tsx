import { memo } from 'react';

import type { IMemberScheduleEntry } from '@/api/clients/dto/shifts-dto';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { AddShiftButton } from '@/features/weekly-schedule/components/weekly-member-shifts-table/add-shift-button';
import { MemberUnavailability } from '@/features/weekly-schedule/components/weekly-member-shifts-table/member-unavailability';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { OCCUPATION_TYPE } from '@/shared/constants';
import { usePermissionsData } from '@/store';
import { checkIsAllDay, formatISOString } from '@/utils/format-date';

type MemberSchedulesProps = {
  memberSchedule: IMemberScheduleEntry;
  scheduleIndex: number;
  onAddShift: VoidFunction;
  isDateInPast: boolean;
};

function MemberSchedulesComponent({
  memberSchedule,
  scheduleIndex,
  isDateInPast,
  onAddShift,
}: MemberSchedulesProps) {
  const { permissions } = usePermissionsData();
  const { data: outlet } = useGetCurrentOutletDetails();

  const isAllDay =
    memberSchedule.occupation_type === OCCUPATION_TYPE.TIME_OFF &&
    checkIsAllDay(
      formatISOString({
        date: memberSchedule.start_time,
        formatOption: 'HH:mm',
        timezone: outlet?.timezone,
      }),
      formatISOString({
        date: memberSchedule.end_time,
        formatOption: 'HH:mm',
        timezone: outlet?.timezone,
      }),
    );

  return (
    <div>
      {isAllDay ? (
        <p className="text-xs font-lexend text-destructive">
          Unavailable all day
        </p>
      ) : (
        <div>
          {!isDateInPast && scheduleIndex === 0 && (
            <WithContentPolicyGuard
              isPolicyValid={
                permissions?.outlet_shifts?.staffing_request?.write
              }
            >
              <AddShiftButton onClick={onAddShift} />
            </WithContentPolicyGuard>
          )}
          <MemberUnavailability entry={memberSchedule} />
        </div>
      )}
    </div>
  );
}

export const MemberSchedules = memo(MemberSchedulesComponent);
