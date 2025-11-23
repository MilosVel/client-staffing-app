import type { IWeeklyReportMemberOverview } from '@/api/clients/dto/timesheet-dto';
import { Avatar } from '@/components/ui/avatar';

type WeeklyReportMemberDetailsProps = {
  memberDetails: IWeeklyReportMemberOverview | undefined;
};

export const WeeklyReportMemberDetails = ({
  memberDetails,
}: WeeklyReportMemberDetailsProps) => {
  return (
    <div className="flex flex-col items-center justify-center gap-y-2 rounded-md bg-popover py-8">
      <Avatar photo={memberDetails?.photo_url as string} className="size-26" />
      <p className="font-semibold">
        {memberDetails?.first_name} {memberDetails?.middle_name}{' '}
        {memberDetails?.last_name}{' '}
      </p>
    </div>
  );
};
