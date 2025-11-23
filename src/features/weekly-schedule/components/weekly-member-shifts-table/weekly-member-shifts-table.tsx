import { isToday } from 'date-fns';
import { memo } from 'react';

import type {
  IMemberScheduleItem,
  IWeeklyOpenShift,
} from '@/api/clients/dto/shifts-dto';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table as ReactTable,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table/table';
import { NoMembersInfo } from '@/features/weekly-schedule/components/weekly-member-shifts-table/no-members-info';
import { SkeletonLoader } from '@/features/weekly-schedule/components/weekly-member-shifts-table/skeleton-loader';
import { WeeklyMembersOpenShiftsRow } from '@/features/weekly-schedule/components/weekly-member-shifts-table/weekly-members-open-shifts-row';
import { WeeklyMembersShiftsRow } from '@/features/weekly-schedule/components/weekly-member-shifts-table/weekly-members-shifts-row';
import { useCreateWeekdays } from '@/features/weekly-schedule/hooks';
import { cn } from '@/utils/theme';

type WeeklyMemberShiftsTableProps = {
  memberScheduleItem: IMemberScheduleItem[];
  openShifts: IWeeklyOpenShift[];
  isLoadingShifts: boolean;
  selectedDate: Date;
  searchMember: React.JSX.Element;
};

function WeeklyMemberShiftsTableComponent({
  memberScheduleItem,
  openShifts,
  isLoadingShifts,
  searchMember,
  selectedDate,
}: WeeklyMemberShiftsTableProps) {
  const { weekDates } = useCreateWeekdays(selectedDate);

  return (
    <div className="overflow-x-auto rounded-sm border border-border">
      <ReactTable className="w-full table-auto">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="sticky-left-column w-48 min-w-48 bg-card p-2">
              {searchMember}
            </TableHead>
            {weekDates.map(({ formatted, preview }) => (
              <TableHead
                key={formatted}
                className={cn(
                  'h-auto min-w-[220px] border-r border-border p-5 text-center font-lexend text-muted-foreground last:border-r-0',
                  {
                    'bg-muted/40': isToday(formatted),
                  },
                )}
              >
                {isLoadingShifts ? (
                  <Skeleton className="my-4 h-4 w-full" />
                ) : (
                  preview
                )}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoadingShifts ? (
            <SkeletonLoader />
          ) : (
            <>
              <WeeklyMembersOpenShiftsRow
                weekDates={weekDates}
                openShifts={openShifts}
              />

              {memberScheduleItem.length === 0 ? (
                <NoMembersInfo />
              ) : (
                memberScheduleItem.map((item) => (
                  <WeeklyMembersShiftsRow
                    key={item.member_id}
                    memberScheduleItem={item}
                    weekDates={weekDates}
                  />
                ))
              )}
            </>
          )}
        </TableBody>
      </ReactTable>
    </div>
  );
}

export const WeeklyMemberShiftsTable = memo(WeeklyMemberShiftsTableComponent);
