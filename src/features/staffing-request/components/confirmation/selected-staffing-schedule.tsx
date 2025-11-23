import type { Schedule } from '@/features/staffing-request/schema';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { ChargeDetails } from '@/shared/components/staffing-request/charges-details';
import { CurrentChargeDetails } from '@/shared/components/staffing-request/current-charge-details';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';
import { formatDateToString, generateWeekDays } from '@/utils/format-date';
import { cn } from '@/utils/theme';

type SelectedStaffingScheduleProps = {
  schedule: Schedule[];
};

const weekDays = generateWeekDays({ shortWeekDay: true });

export function SelectedStaffingSchedule({
  schedule,
}: SelectedStaffingScheduleProps) {
  const { data: outlet } = useGetCurrentOutletDetails();

  const renderedStaffingPositions = schedule.map((item, index) => {
    const renderedRepeatingDays = weekDays.map((day) => {
      return (
        <div
          key={day.value}
          className={cn(
            'flex size-7 items-center justify-center rounded-full border text-center disabled:opacity-40',
            {
              'border-0 bg-primary-foreground/10 text-primary':
                item.repeat_days.includes(day.value),
              'border opacity-50': !item.repeat_days.includes(day.value),
            },
          )}
        >
          <span className="text-center font-lexend text-xs">{day.label}</span>
        </div>
      );
    });

    const renderedPositions = item.staffing_positions.map((position) => {
      const staffNumber = +position.open_shift_staff_number;

      const renderedSelectedStaff = !!position.selected_staff_details
        ?.length && (
        <>
          <p className="font-lexend">Custom Choice Staff:</p>
          <div className="mt-1">
            {position.selected_staff_details.map((member) => {
              return (
                <div key={member.id}>
                  <p className="text-muted-foreground">
                    {member.first_name} {member.middle_name} {member.last_name}
                  </p>

                  {member.processedChargeData?.currentHourlyRate && (
                    <CurrentChargeDetails
                      currentCharge={
                        member.processedChargeData.currentHourlyRate
                      }
                      isTitleVisible={
                        !!member.processedChargeData?.descriptions?.length
                      }
                    />
                  )}
                  {!!member.processedChargeData?.descriptions?.length && (
                    <ChargeDetails chargeData={member.processedChargeData} />
                  )}
                </div>
              );
            })}
          </div>
        </>
      );

      return (
        <div
          key={position.position_id}
          className="grid grid-cols-2 not-last:mb-4"
        >
          <div>
            <p className="font-lexend text-muted-foreground">
              {position.position_name}
            </p>
          </div>
          <div className="text-right">
            {!!staffNumber && (
              <div>
                <p>
                  <span className="font-lexend">Open Shift No. of Staff: </span>
                  {staffNumber}
                </p>
                {position.openShiftProcessedChargeData?.currentHourlyRate && (
                  <CurrentChargeDetails
                    currentCharge={
                      position.openShiftProcessedChargeData.currentHourlyRate
                    }
                    isTitleVisible={
                      !!position.openShiftProcessedChargeData?.descriptions
                        ?.length
                    }
                  />
                )}
                {!!position.openShiftProcessedChargeData?.descriptions
                  ?.length && (
                  <ChargeDetails
                    chargeData={position.openShiftProcessedChargeData}
                  />
                )}
              </div>
            )}
            {renderedSelectedStaff}
          </div>
        </div>
      );
    });

    return (
      <StaffingRequestCard key={index}>
        <div>
          <div className="mb-3 flex flex-col justify-between lg:flex-row">
            {item.is_repeating ? (
              <p className="font-lexend">
                {formatDateToString({
                  date: item.start_date as Date,
                  timezone: outlet?.timezone,
                  formatOption: 'MM/dd/yyyy',
                })}{' '}
                -{' '}
                {formatDateToString({
                  date: item.repeat_end_date as Date,
                  timezone: outlet?.timezone,
                  formatOption: 'MM/dd/yyyy',
                })}
              </p>
            ) : (
              <p className="max-w-sm font-lexend">
                {item.dates
                  .map((date) => {
                    return formatDateToString({
                      date,
                      timezone: outlet?.timezone,
                      formatOption: 'MM/dd/yyyy',
                    });
                  })
                  .join(', ')}
              </p>
            )}
            <p className="font-lexend">
              {item.start_time} - {item.end_time}
            </p>
          </div>
          {item.is_repeating && (
            <div className="flex items-center gap-x-3">
              {renderedRepeatingDays}
            </div>
          )}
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
