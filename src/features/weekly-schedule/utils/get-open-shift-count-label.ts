export function getOpenShiftCountLabel(
  openShiftsCount: number,
  draftShiftsCount: number,
) {
  if (openShiftsCount > 0 && draftShiftsCount > 0) {
    return `${openShiftsCount} open and ${draftShiftsCount} draft`;
  }
  if (openShiftsCount > 0) {
    return `${openShiftsCount} open`;
  }
  if (draftShiftsCount > 0) {
    return `${draftShiftsCount} draft`;
  }
  return '';
}
