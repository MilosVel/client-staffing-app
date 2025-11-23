import type { IMemberOnShift } from '@/api/clients/dto/timesheet-dto';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { WithGoogleProvider } from '@/components/hoc/with-google-provider';
import { Avatar } from '@/components/ui/avatar';
import { MapUserMovements } from '@/features/timesheet/components/daily-shift-timeline-table/details/MapUserMovements';
import { MemberPosition } from '@/shared/components/member-position';
import { usePermissionsData } from '@/store';

type DailyShiftMemberDetailsProps = {
  memberDetails: IMemberOnShift;
};

export const DailyShiftMemberDetails = ({
  memberDetails,
}: DailyShiftMemberDetailsProps) => {
  const { permissions } = usePermissionsData();

  return (
    <WithGoogleProvider>
      <div className="flex flex-col gap-y-1 rounded-md bg-popover px-5 pb-5 pt-3">
        <div className="flex flex-col sm:flex-row justify-center items-center gap-x-3 mb-3">
          <Avatar
            photo={memberDetails.photo_url}
            className="shadow-md size-24 rounded-md"
            alt={`${memberDetails.first_name}'s photo`}
          />
          <div className="space-y-0.5">
            <p className="pt-2 font-semibold">
              {memberDetails?.first_name} {memberDetails?.middle_name}{' '}
              {memberDetails?.last_name}
            </p>

            <MemberPosition positionId={memberDetails?.position_id} />
          </div>
        </div>

        <WithContentPolicyGuard
          isPolicyValid={permissions?.shift_tracking?.location_track?.read}
        >
          <MapUserMovements memberDetails={memberDetails} />
        </WithContentPolicyGuard>
      </div>
    </WithGoogleProvider>
  );
};
