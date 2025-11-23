import { differenceInCalendarDays } from 'date-fns';

import type {
  IMemberDetails,
  IMemberScheduleEntry,
} from '@/api/clients/dto/shifts-dto';
import { usePublishDraftShift } from '@/features/weekly-schedule/api/mutations';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { useWeeklyScheduleActions } from '@/store';
import { formatISOString } from '@/utils/format-date';

export function useShiftActions() {
  const {
    handleToggleModal,
    handleSetAddShiftData,
    handleSetAddOpenShiftData,
    handleSetUpdateShiftData,
    handleApplyBreak,
  } = useWeeklyScheduleActions();
  const { mutate: handlePublishShift } = usePublishDraftShift();
  const { data: outletDetailsData } = useGetCurrentOutletDetails();

  const handleAddShift =
    (
      date: string,
      member: IMemberDetails,
      entries?: IMemberScheduleEntry[],
      allEntries?: IMemberScheduleEntry[],
    ) =>
    () => {
      handleSetAddShiftData({
        date,
        memberFullName: `${member.first_name} ${member.middle_name || ''} ${member.last_name}`,
        memberId: member.id,
        memberPositions: member.positions ?? [],
        entries: entries?.length
          ? entries.map((slot) => ({
              startTime: formatISOString({
                date: slot.start_time,
                formatOption: 'h:mm a',
                timezone: outletDetailsData?.timezone,
              }),
              endTime: formatISOString({
                date: slot.end_time,
                formatOption: 'h:mm a',
                timezone: outletDetailsData?.timezone,
              }),
              // TODO: REMOVE ONCE BACKEND FIX ISSUE
              isOvernight:
                !!slot.shift?.is_overnight ||
                differenceInCalendarDays(
                  formatISOString({
                    date: slot?.end_time as string,
                    formatOption: 'M/d/yyyy h:mm:ss a',
                    timezone: outletDetailsData?.timezone,
                  }),
                  slot?.date as string,
                ) > 0,
            }))
          : [],
        allEntries: allEntries ?? [],
      });
      handleToggleModal('addShift');
    };

  const handleAddOpenShift = (date: string) => () => {
    handleSetAddOpenShiftData({
      date,
    });
    handleToggleModal('addOpenShift');
  };

  const handlePublishDraftShift = (shiftId: number) => () => {
    handlePublishShift([shiftId]);
  };

  const handleOpenDeleteDraftShiftModal = (shiftId: number) => () => {
    handleSetUpdateShiftData({
      id: shiftId,
    });
    handleToggleModal('deleteDraftShift');
  };

  const handleOpenUpdateShiftTimeModal =
    ({
      id,
      startTime,
      endTime,
      entries,
      allEntries,
      date,
    }: {
      id: number;
      startTime: string;
      endTime: string;
      date: string;
      entries?: IMemberScheduleEntry[];
      allEntries?: IMemberScheduleEntry[];
    }) =>
    () => {
      handleSetUpdateShiftData({
        id,
        startTime,
        endTime,
        date,
        entries: entries?.length
          ? entries.map((slot) => ({
              startTime: slot.start_time,
              endTime: slot.end_time,
              isOvernight:
                !!slot.shift.is_overnight ||
                differenceInCalendarDays(slot.end_time, slot.date) > 0,
            }))
          : [],
        allEntries: allEntries ?? [],
      });
      handleToggleModal('updateShiftTime');
    };

  const handleOpenCancelShiftModal = (shiftId: number) => () => {
    handleSetUpdateShiftData({
      id: shiftId,
    });
    handleToggleModal('cancelShift');
  };

  const handleOpenUpdateShiftPositionModal =
    ({
      id,
      member,
      date,
      position_id,
    }: {
      id: number;
      member: IMemberDetails;
      date: string;
      position_id: number;
    }) =>
    () => {
      handleSetUpdateShiftData({
        id,
        positionId: position_id,
        member,
        date,
      });
      handleToggleModal('updateShiftPosition');
    };
  const handleApplyBreakModal =
    ({ shift_id }: { shift_id: number }) =>
    () => {
      handleApplyBreak({
        shift_id,
      });
      handleToggleModal('applyBreak');
    };

  return {
    handleAddShift,
    handleAddOpenShift,
    handlePublishDraftShift,
    handleOpenDeleteDraftShiftModal,
    handleOpenCancelShiftModal,
    handleOpenUpdateShiftTimeModal,
    handleOpenUpdateShiftPositionModal,
    handleApplyBreakModal,
  };
}
