import { Avatar } from '@/components/ui/avatar';
import { InstructionDetailsCard } from '@/features/weekly-schedule/components/weekly-member-shifts-table/instruction-details-card';
import { ShiftTimeDetails } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/shift-details/shift-time-details';
import { ShiftWhatToWearDetails } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/shift-details/shift-what-to-wear-details';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { MemberPosition } from '@/shared/components/member-position';
import { getShiftCardStyle, getShiftStatus } from '@/shared/utils';
import type { ShiftDetails } from '@/store/weekly-schedule/initial-state';
import { formatAddress } from '@/utils/format-address';
import { cn } from '@/utils/theme';

type ShiftDetailsContentProps = {
  data: ShiftDetails | null;
};

export function ShiftDetailsContent({ data }: ShiftDetailsContentProps) {
  const { data: outlet } = useGetCurrentOutletDetails();

  const { text } = getShiftCardStyle(data?.schedule?.shift?.status as string);
  const shiftStatusText = getShiftStatus(
    data?.schedule?.shift?.status as string,
  );

  const hasPositionInstructions = data?.schedule?.shift?.position.instructions;
  const hasRequisites = data?.schedule?.shift?.position.requisites;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-x-2">
        <Avatar photo={data?.member.photoUrl as string} className="size-12" />
        <div>
          <p className="font-lexend">{data?.member.fullName}</p>
          <MemberPosition
            positionId={data?.schedule?.shift?.position?.position_id as number}
            positionCharge={data?.schedule?.shift.hourly_charge}
          />
        </div>
      </div>

      <p>
        <span className="font-lexend">Shift status: </span>
        <span className={cn(text)}>{shiftStatusText}</span>
      </p>

      {data?.schedule?.shift?.address && (
        <p>
          <span className="font-lexend">Address: </span>
          <span className="whitespace-pre-wrap">
            {formatAddress(data?.schedule?.shift?.address)}
          </span>
        </p>
      )}
      <ShiftTimeDetails data={data} timezone={outlet?.timezone || ''} />

      {data?.schedule?.shift?.location?.location_instructions && (
        <InstructionDetailsCard
          title="Location Instructions"
          text={data.schedule.shift.location.location_instructions}
        />
      )}

      <ShiftWhatToWearDetails data={data} />

      {hasPositionInstructions && (
        <InstructionDetailsCard
          title="What is expected from employee"
          text={data.schedule.shift.position.instructions}
        />
      )}

      {hasRequisites && (
        <InstructionDetailsCard
          title="What to bring"
          text={data.schedule.shift.position.requisites}
        />
      )}
    </div>
  );
}
