import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { useGetWeeklyOpenShift } from '@/features/weekly-schedule/api/queries';
import { CancelOpenShiftDialogForm } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/cancel-open-shift-dialog-form';
import { DeleteShiftDialogForm } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/delete-shift-dialog-form';
import { OpenShiftSelectionSection } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-selection-section';
import { OpenShiftTable } from '@/features/weekly-schedule/components/weekly-member-shifts-table/open-shift-table';
import {
  useShiftCancellation,
  useShiftDeletion,
  useShiftPublishing,
  useShiftSelection,
} from '@/features/weekly-schedule/hooks';
import { groupSelectedShiftsByStatus } from '@/features/weekly-schedule/utils/group-selected-shifts-by-status';
import { SHIFT_STATE } from '@/shared/constants';
import { useWeeklyScheduleData } from '@/store';

export function OpenShiftContent() {
  const { openShiftDetails } = useWeeklyScheduleData();

  const { data: openShiftData, isLoading: isLoadingOpenShifts } =
    useGetWeeklyOpenShift({
      filters: {
        start_time: openShiftDetails?.date,
      },
    });

  const {
    selectedShifts,
    selectedCount,
    allSelected,
    someSelected,
    handleSelectAll,
    handleSelectShift,
    handleClearSelection,
    handleRemoveFromSelection,
  } = useShiftSelection({ shifts: openShiftData?.shifts ?? [] });

  const { isPublishing, handlePublishShift, handlePublishMultipleShifts } =
    useShiftPublishing();

  const {
    cancelShiftActions,
    filteredOpenShifts,
    singleCancelShiftId,
    handleCancelShift,
    handleBatchCancel,
    handleCancelSuccess,
  } = useShiftCancellation({
    selectedShifts,
    shifts: openShiftData?.shifts ?? [],
    onRemoveFromSelection: handleRemoveFromSelection,
  });

  const {
    deleteShiftActions,
    filteredDraftShifts,
    singleDeleteShiftId,
    handleDeleteShift,
    handleBatchDelete,
    handleDeleteSuccess,
  } = useShiftDeletion({
    selectedShifts,
    shifts: openShiftData?.shifts ?? [],
    onRemoveFromSelection: handleRemoveFromSelection,
  });

  const shiftsByStatus = groupSelectedShiftsByStatus(
    selectedShifts,
    openShiftData?.shifts ?? [],
  );

  const openShiftsCount = shiftsByStatus[SHIFT_STATE.OPEN]?.length || 0;
  const draftShiftsCount = shiftsByStatus[SHIFT_STATE.DRAFT_OPEN]?.length || 0;

  const handleBatchPublish = () => {
    const draftShiftIds =
      shiftsByStatus[SHIFT_STATE.DRAFT_OPEN]?.map((shift) => shift.id) || [];
    handlePublishMultipleShifts(draftShiftIds);
  };

  return (
    <>
      <div className="space-y-4">
        {selectedCount >= 2 && (
          <OpenShiftSelectionSection
            selectedCount={selectedCount}
            openShiftsCount={openShiftsCount}
            draftShiftsCount={draftShiftsCount}
            isPublishing={isPublishing}
            onBatchCancelOpen={handleBatchCancel}
            onBatchPublish={handleBatchPublish}
            onBatchDeleteDrafts={handleBatchDelete}
            onClearSelection={handleClearSelection}
          />
        )}

        <OpenShiftTable
          data={openShiftData}
          isLoading={isLoadingOpenShifts}
          selectedShifts={selectedShifts}
          allSelected={allSelected}
          someSelected={someSelected}
          isPublishing={isPublishing}
          handleSelectAll={handleSelectAll}
          handleSelectShift={handleSelectShift}
          handlePublishShift={handlePublishShift}
          handleDeleteShift={handleDeleteShift}
          handleCancelShift={handleCancelShift}
          isSelectedDateInPast={openShiftDetails?.isSelectedDateInPast || false}
        />
      </div>

      <CommonDialog
        title="Cancel Open Shift"
        isOpen={cancelShiftActions.isOpen}
        lightBackdrop
        onOpenChange={cancelShiftActions.toggle}
        content={
          <CancelOpenShiftDialogForm
            selectedShifts={
              singleCancelShiftId
                ? new Set([singleCancelShiftId])
                : filteredOpenShifts
            }
            onSuccess={handleCancelSuccess}
            onClose={cancelShiftActions.close}
          />
        }
      />

      <CommonDialog
        title="Delete Draft Shift"
        isOpen={deleteShiftActions.isOpen}
        lightBackdrop
        onOpenChange={deleteShiftActions.toggle}
        content={
          <DeleteShiftDialogForm
            selectedShifts={
              singleDeleteShiftId
                ? new Set([singleDeleteShiftId])
                : filteredDraftShifts
            }
            onSuccess={handleDeleteSuccess}
            onClose={deleteShiftActions.close}
          />
        }
      />
    </>
  );
}
