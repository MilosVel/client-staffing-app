import { checkIsOvernightShift } from '@/shared/utils/check-overnight-shift';
import { convertTimeToMinutes } from '@/utils/format-time';

export function getShiftDurationInMinutes(
  startTime: string,
  endTime: string,
  referenceDate?: Date,
) {
  if (!startTime || !endTime) return 0;

  const startInMinutes = convertTimeToMinutes(startTime);
  let endInMinutes = convertTimeToMinutes(endTime);

  const isOvernight = checkIsOvernightShift(
    startTime,
    referenceDate || new Date(),
    endTime,
  );

  if (isOvernight) {
    endInMinutes += 24 * 60;
  }

  return endInMinutes - startInMinutes;
}

export function checkIsShiftDurationValid(
  minimumDuration: number,
  maximumDuration: number,
  selectedShiftDurationInMinutes: number,
) {
  if (!selectedShiftDurationInMinutes) return true;

  const isMinDurationValid = selectedShiftDurationInMinutes >= minimumDuration;
  const isMaxDurationValid = selectedShiftDurationInMinutes <= maximumDuration;

  return isMinDurationValid && isMaxDurationValid;
}

export function checkIsMaximumShiftDurationValid(
  maximumDuration: number,
  selectedShiftDurationInMinutes: number,
) {
  if (!selectedShiftDurationInMinutes) return true;

  return selectedShiftDurationInMinutes <= maximumDuration;
}
