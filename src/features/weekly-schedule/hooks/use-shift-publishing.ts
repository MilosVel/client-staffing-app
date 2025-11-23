import { usePublishDraftShift } from '@/features/weekly-schedule/api/mutations';

export const useShiftPublishing = () => {
  const { mutate: publishShift, isPending: isPublishing } =
    usePublishDraftShift();

  const handlePublishShift = (shiftId: number) => {
    publishShift([shiftId]);
  };

  const handlePublishMultipleShifts = (shiftIds: number[]) => {
    publishShift(shiftIds);
  };

  return {
    isPublishing,
    handlePublishShift,
    handlePublishMultipleShifts,
  };
};
