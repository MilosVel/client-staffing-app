import type { IWeeklyOpenShift } from '@/api/clients/dto/shifts-dto';
import { TableCell, TableRow } from '@/components/ui/table/table';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { formatDateToUTC, formatISOString } from '@/utils/format-date';

import { OpenShiftCell } from './open-shift-cell';

type WeeklyMembersOpenShiftsRowProps = {
  weekDates: {
    date: Date;
    formatted: string;
    preview: string;
  }[];
  openShifts: IWeeklyOpenShift[];
};

export function WeeklyMembersOpenShiftsRow({
  weekDates,
  openShifts,
}: WeeklyMembersOpenShiftsRowProps) {
  const { data: outlet } = useGetCurrentOutletDetails();

  const todayInUtcDate = formatDateToUTC(new Date());
  const todayInOutletTimezone = formatISOString({
    date: todayInUtcDate,
    formatOption: 'yyyy-MM-dd',
    timezone: outlet?.timezone,
  });

  return (
    <TableRow className="hover:bg-transparent">
      <TableCell className="sticky-left-column w-48 min-w-48 bg-card p-2 font-lexend">
        Open Shifts
      </TableCell>
      {weekDates.map(({ formatted }) => (
        <OpenShiftCell
          key={`open-shift-${formatted}`}
          formatted={formatted}
          openShifts={openShifts}
          todayInOutletTimezone={todayInOutletTimezone}
        />
      ))}
    </TableRow>
  );
}
