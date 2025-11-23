import type { IWeeklyPosition } from '@/api/clients/dto/shifts-dto';
import { WithGoogleProvider } from '@/components/hoc/with-google-provider';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { ApplyBreak } from '@/features/weekly-schedule/components/weekly-member-shifts-table/apply-break';
import { CancelShift } from '@/features/weekly-schedule/components/weekly-member-shifts-table/cancel-shift';
import { DeleteDraftShift } from '@/features/weekly-schedule/components/weekly-member-shifts-table/delete-draft-shift';
import { AddOpenShiftContent } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/add-open-shift-content';
import { OpenShiftContent } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-content';
import { ShiftDetailsContent } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/shift-details-content';
import { SingleShiftRequestContent } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-content';
import { UpdateShiftPosition } from '@/features/weekly-schedule/components/weekly-member-shifts-table/update-shift-position';
import { UpdateShiftTime } from '@/features/weekly-schedule/components/weekly-member-shifts-table/update-shift-time/update-shift-time';
import { useWeeklyScheduleActions, useWeeklyScheduleData } from '@/store';
import type { ModalVariant } from '@/store/weekly-schedule/initial-state';

export function WeeklySchedulewModals() {
  const { handleToggleModal } = useWeeklyScheduleActions();
  const {
    shiftDetails,
    addShiftData,
    addOpenShiftData,
    updateShiftData,
    openShiftDetails,
    modalType,
    isShiftModalOpen,
  } = useWeeklyScheduleData();

  const handleModalOpenChange = (modalToOpen: ModalVariant) => () => {
    handleToggleModal(modalToOpen);
  };

  return (
    <>
      <CommonDialog
        title={`Open Shifts for ${openShiftDetails?.date}`}
        className="max-w-[90%]"
        isOpen={isShiftModalOpen && modalType === 'openShift'}
        onOpenChange={handleModalOpenChange('openShift')}
        content={<OpenShiftContent />}
        withCloseButton
      />
      <CommonDialog
        title={`Add Shift for ${addShiftData?.memberFullName}`}
        disableOutsideClick
        className="max-w-xl"
        isOpen={isShiftModalOpen && modalType === 'addShift'}
        onOpenChange={handleModalOpenChange('addShift')}
        content={
          <WithGoogleProvider>
            <SingleShiftRequestContent />
          </WithGoogleProvider>
        }
      />
      <CommonDialog
        title={`Add Open Shift for ${addOpenShiftData?.date}`}
        disableOutsideClick
        className="max-w-xl"
        isOpen={isShiftModalOpen && modalType === 'addOpenShift'}
        onOpenChange={handleModalOpenChange('addOpenShift')}
        content={
          <WithGoogleProvider>
            <AddOpenShiftContent />
          </WithGoogleProvider>
        }
      />
      <CommonDialog
        title={`Shift Details for ${shiftDetails?.schedule?.date}`}
        className="max-w-2xl"
        isOpen={isShiftModalOpen && modalType === 'shiftDetails'}
        onOpenChange={handleModalOpenChange('shiftDetails')}
        content={<ShiftDetailsContent data={shiftDetails} />}
        withCloseButton
      />

      <CommonDialog
        title={`Update ${updateShiftData?.member?.first_name} ${updateShiftData?.member?.middle_name || ''} ${updateShiftData?.member?.last_name} position for ${updateShiftData?.date}`}
        isOpen={isShiftModalOpen && modalType === 'updateShiftPosition'}
        onOpenChange={handleModalOpenChange('updateShiftPosition')}
        content={
          <UpdateShiftPosition
            handleCloseUpdatePositionModal={handleModalOpenChange(
              'shiftDetails',
            )}
            selectedShiftId={updateShiftData?.id as number}
            selectedShiftPositionId={updateShiftData?.positionId as number}
            memberPositions={
              updateShiftData?.member?.positions as IWeeklyPosition[]
            }
          />
        }
      />
      <CommonDialog
        title="Cancel shift"
        isOpen={isShiftModalOpen && modalType === 'cancelShift'}
        onOpenChange={handleModalOpenChange('cancelShift')}
        content={
          <CancelShift
            handleCloseCancelShiftModal={handleModalOpenChange('cancelShift')}
            selectedShiftId={updateShiftData?.id as number}
          />
        }
      />

      <CommonDialog
        title="Delete draft"
        isOpen={isShiftModalOpen && modalType === 'deleteDraftShift'}
        onOpenChange={handleModalOpenChange('deleteDraftShift')}
        content={
          <DeleteDraftShift
            handleCloseDeleteDraftShiftModal={handleModalOpenChange(
              'deleteDraftShift',
            )}
            selectedShiftId={updateShiftData?.id as number}
          />
        }
      />

      <CommonDialog
        title="Update shift time"
        isOpen={isShiftModalOpen && modalType === 'updateShiftTime'}
        onOpenChange={handleModalOpenChange('updateShiftTime')}
        content={
          <UpdateShiftTime
            handleCloseUpdateShiftModal={handleModalOpenChange(
              'updateShiftTime',
            )}
            selectedShiftId={updateShiftData?.id as number}
            selectedShiftStartTime={updateShiftData?.startTime as string}
            selectedShiftEndTime={updateShiftData?.endTime as string}
            selectedMemberUnavailableSlots={updateShiftData?.entries ?? []}
            allMemberEntries={updateShiftData?.allEntries ?? []}
            selectedDate={updateShiftData?.date as string}
          />
        }
      />
      <CommonDialog
        title="Apply break"
        isOpen={isShiftModalOpen && modalType === 'applyBreak'}
        onOpenChange={handleModalOpenChange('applyBreak')}
        content={
          <ApplyBreak
            handleCloseApplyBreakModal={handleModalOpenChange('applyBreak')}
          />
        }
      />
    </>
  );
}
