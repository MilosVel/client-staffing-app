import { memo } from 'react';

import type { IMemberScheduleItem } from '@/api/clients/dto/shifts-dto';
import { TableRow } from '@/components/ui/table/table';
import { MemberCell } from '@/features/weekly-schedule/components/weekly-member-shifts-table/member-cell';
import { ShiftCell } from '@/features/weekly-schedule/components/weekly-member-shifts-table/shift-cell';

type WeeklyMembersShiftsRowProps = {
  memberScheduleItem: IMemberScheduleItem;
  weekDates: {
    date: Date;
    formatted: string;
    preview: string;
  }[];
};

function WeeklyMembersShiftsRowComponent({
  memberScheduleItem,
  weekDates,
}: WeeklyMembersShiftsRowProps) {
  return (
    <TableRow className="hover:bg-transparent">
      <MemberCell member={memberScheduleItem.member} />
      {weekDates.map(({ formatted }) => (
        <ShiftCell
          key={`${memberScheduleItem.member_id}-${formatted}`}
          date={formatted}
          memberScheduleItem={memberScheduleItem}
        />
      ))}
    </TableRow>
  );
}

export const WeeklyMembersShiftsRow = memo(WeeklyMembersShiftsRowComponent);
