import { formatFixedBreak } from '@/features/timesheet/utils/format-fixed-break';
import { BREAK_TYPE, SHIFT_STATE } from '@/shared/constants';
import { convertUppercaseToCapitalize } from '@/utils/common';
import { formatMinutesInFullTime } from '@/utils/format-time';

export function getBreakDisplayText(member: {
  status: string;
  break_type: string;
  break_duration_in_minutes: number;
  break_after_work_period_in_minutes: number;
  total_break_in_minutes: number | null;
}): string {
  if (member.status === SHIFT_STATE.COMPLETED) {
    if (member.total_break_in_minutes) {
      return formatMinutesInFullTime(member.total_break_in_minutes).fullTime;
    }

    return 'Break is not used';
  }

  if (member.break_type === BREAK_TYPE.FIXED) {
    return formatFixedBreak(
      member.break_duration_in_minutes,
      member.break_after_work_period_in_minutes,
    );
  }

  return `${convertUppercaseToCapitalize(member.break_type)} break`;
}
