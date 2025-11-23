import { formatMinutesInFullTime } from '@/utils/format-time';

function formatBreakDuration(durationInMinutes: number | undefined) {
  if (!durationInMinutes) return '0';
  return formatMinutesInFullTime(durationInMinutes).fullTime;
}

export function formatFixedBreak(
  breakDurationInMinutes: number | undefined,
  breakAfterWorkPeriodInMinutes: number | undefined,
) {
  const breakDuration = formatBreakDuration(breakDurationInMinutes);

  if (!breakAfterWorkPeriodInMinutes) {
    return breakDuration;
  }

  const workPeriod = formatBreakDuration(breakAfterWorkPeriodInMinutes);
  return `${breakDuration} after ${workPeriod} of work`;
}
