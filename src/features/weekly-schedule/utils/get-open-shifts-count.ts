import type { IShift } from '@/api/clients/dto/shifts-dto';
import { SHIFT_STATE } from '@/shared/constants';

export const getOpenShiftsCount = (shifts: IShift[]) => {
  let openShiftsCount = 0;
  let draftShiftsCount = 0;

  for (const shift of shifts) {
    if (shift.status === SHIFT_STATE.OPEN) {
      openShiftsCount++;
    } else if (shift.status === SHIFT_STATE.DRAFT_OPEN) {
      draftShiftsCount++;
    }
  }

  return { openShiftsCount, draftShiftsCount };
};
