import { parseISO } from 'date-fns';

import type { SingleShiftSchedule } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-schema';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';
import { formatCurrency } from '@/utils/format-currency';
import { formatDateToString } from '@/utils/format-date';

type SelectedSingleShiftScheduleProps = {
  schedule: SingleShiftSchedule[];
  shiftDate: string | undefined;
};

const STAFF_NUMBER = 1;

export function SelectedSingleShiftSchedule({
  schedule,
  shiftDate,
}: SelectedSingleShiftScheduleProps) {
  const { data: outlet } = useGetCurrentOutletDetails();

  const renderedStaffingPositions = schedule.map((item, index) => {
    const renderedPositions = item.staffing_positions.map((position) => {
      return (
        <div
          key={position.position_id}
          className="flex items-center justify-between not-last:mb-4"
        >
          <div>
            <p className="font-lexend text-muted-foreground">
              {position.position_name} -{' '}
              {`${formatCurrency(position.processedChargeData?.currentHourlyRate || 0)}/h`}
            </p>
          </div>
          <div>
            <p>
              <span className="font-lexend">Staff: </span>
              {STAFF_NUMBER}
            </p>
          </div>
        </div>
      );
    });

    return (
      <StaffingRequestCard key={index}>
        <div>
          <div className="mb-3 flex flex-col justify-between lg:flex-row">
            <p className="max-w-sm font-lexend">
              {formatDateToString({
                date: parseISO(shiftDate as string),
                timezone: outlet?.timezone,
                formatOption: 'MM/dd/yyyy',
              })}
            </p>
            <p className="font-lexend">
              {item.start_time} - {item.end_time}
            </p>
          </div>
        </div>
        <hr />
        <div>{renderedPositions}</div>
      </StaffingRequestCard>
    );
  });

  return (
    <div>
      <h3 className="my-3">Schedule & positions</h3>
      <div>{renderedStaffingPositions}</div>
    </div>
  );
}
