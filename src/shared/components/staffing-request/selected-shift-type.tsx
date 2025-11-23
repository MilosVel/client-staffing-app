import { Clock } from 'lucide-react';

import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';
import { BREAK_TYPE, SHIFT_TYPE } from '@/shared/constants';
import { formatBreakOption } from '@/shared/utils';
import { convertUppercaseToCapitalize } from '@/utils/common';

type SelectedShiftTypeProps = {
  shiftType: string;
};

export function SelectedShiftType({ shiftType }: SelectedShiftTypeProps) {
  const { data: outlet } = useGetCurrentOutletDetails();

  const breakType =
    shiftType === SHIFT_TYPE.TRAINING
      ? BREAK_TYPE.NO_BREAK
      : outlet?.break_type;

  const breakStr = formatBreakOption({
    breakType: breakType || '',
    breakDurationInMinutes: outlet?.break_duration_in_minutes || 0,
    breakAfterWorkPeriodInMinutes:
      outlet?.break_after_work_period_in_minutes || 0,
  });

  return (
    <div>
      <h3 className="my-3">Shift type</h3>
      <StaffingRequestCard>
        <div className="flex items-center gap-x-2">
          <Clock strokeWidth={1.5} className="size-5 text-muted-foreground" />
          <div className="flex items-center gap-x-0.5">
            <p>
              {convertUppercaseToCapitalize(shiftType)} shift: Break of{' '}
              {breakStr}
            </p>
          </div>
        </div>
      </StaffingRequestCard>
    </div>
  );
}
