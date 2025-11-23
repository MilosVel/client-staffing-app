import { BREAK_TYPE } from '@/shared/constants';
import { convertUppercaseToCapitalize } from '@/utils/common';
import { formatMinutesInFullTime } from '@/utils/format-time';

function formatBreakDuration(durationInMinutes: number | undefined) {
  if (!durationInMinutes) return '0';
  return formatMinutesInFullTime(durationInMinutes).fullTime;
}

export function formatBreakOption({
  breakType,
  breakDurationInMinutes = 0,
  breakAfterWorkPeriodInMinutes = 0,
}: {
  breakType: string;
  breakDurationInMinutes: number;
  breakAfterWorkPeriodInMinutes: number;
}) {
  const isFixed = breakType === BREAK_TYPE.FIXED;

  if (!isFixed) {
    return `${convertUppercaseToCapitalize(breakType || '')} break`;
  }

  const breakDuration = formatBreakDuration(breakDurationInMinutes);

  if (!breakAfterWorkPeriodInMinutes) {
    return breakDuration;
  }

  const workPeriod = formatBreakDuration(breakAfterWorkPeriodInMinutes);
  return `${breakDuration} after ${workPeriod} of work`;
}
