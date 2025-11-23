import { Button } from '@/components/ui/button';
import { pluralize } from '@/utils/common';

type OpenShiftSelectionSectionProps = {
  selectedCount: number;
  openShiftsCount: number;
  draftShiftsCount: number;
  isPublishing: boolean;
  onBatchCancelOpen: VoidFunction;
  onBatchPublish: VoidFunction;
  onBatchDeleteDrafts: VoidFunction;
  onClearSelection: VoidFunction;
};

export function OpenShiftSelectionSection({
  selectedCount,
  openShiftsCount,
  draftShiftsCount,
  isPublishing,
  onBatchCancelOpen,
  onBatchPublish,
  onBatchDeleteDrafts,
  onClearSelection,
}: OpenShiftSelectionSectionProps) {
  return (
    <div className="flex items-center justify-between p-3 bg-card border border-border rounded-md ml-auto w-fit">
      <div className="flex items-center gap-2 mr-4">
        <span className="text-sm font-medium">
          {selectedCount} {pluralize(selectedCount, 'shift')} selected
        </span>
      </div>
      <div className="flex gap-2">
        {openShiftsCount > 0 && (
          <Button
            size="sm"
            variant="outline-destructive"
            onClick={onBatchCancelOpen}
          >
            Cancel {openShiftsCount} {pluralize(openShiftsCount, 'open shift')}
          </Button>
        )}

        {draftShiftsCount > 0 && (
          <Button
            size="sm"
            variant="outline-primary"
            onClick={onBatchPublish}
            disabled={isPublishing}
            isLoading={isPublishing}
          >
            Publish {draftShiftsCount}{' '}
            {pluralize(draftShiftsCount, 'draft shift')}
          </Button>
        )}

        {draftShiftsCount > 0 && (
          <Button
            size="sm"
            variant="outline-destructive"
            onClick={onBatchDeleteDrafts}
          >
            Delete {draftShiftsCount}{' '}
            {pluralize(draftShiftsCount, 'draft shift')}
          </Button>
        )}

        <Button size="sm" variant="outline" onClick={onClearSelection}>
          Clear Selection
        </Button>
      </div>
    </div>
  );
}
