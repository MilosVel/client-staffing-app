import type { IMemberScheduleEntry } from '@/api/clients/dto/shifts-dto';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { OCCUPATION_TYPE } from '@/shared/constants';
import { formatISOString } from '@/utils/format-date';

type MemberUnavailabilityProps = {
  entry: IMemberScheduleEntry;
};

export function MemberUnavailability({ entry }: MemberUnavailabilityProps) {
  const { data: outlet } = useGetCurrentOutletDetails();

  const startTime = formatISOString({
    date: entry?.start_time,
    formatOption: 'h:mm a',
    timezone: outlet?.timezone,
  });

  const endTime = formatISOString({
    date: entry?.end_time,
    formatOption: 'h:mm a',
    timezone: outlet?.timezone,
  });

  if (entry?.occupation_type === OCCUPATION_TYPE.TIME_OFF) {
    return (
      <div>
        <p className="text-destructive text-xs font-lexend">
          Unavailable
          <br />
          {startTime} - {endTime}
        </p>
      </div>
    );
  }

  if (entry?.another_client) {
    return (
      <p className="text-destructive text-xs font-lexend">
        On shift for another client
        <br />
        {startTime} - {endTime}
      </p>
    );
  }

  return <></>;
}
