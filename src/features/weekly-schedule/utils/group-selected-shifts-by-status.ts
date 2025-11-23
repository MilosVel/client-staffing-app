import type { IShift } from '@/api/clients/dto/shifts-dto';

export function groupSelectedShiftsByStatus(
  selectedShifts: Set<number>,
  allShifts: IShift[],
) {
  const shiftsByStatus: Record<string, IShift[]> = {};

  selectedShifts.forEach((shiftId) => {
    const shift = allShifts.find((s) => s.id === shiftId);
    if (shift) {
      if (!shiftsByStatus[shift.status]) {
        shiftsByStatus[shift.status] = [];
      }
      shiftsByStatus[shift.status].push(shift);
    }
  });

  return shiftsByStatus;
}
