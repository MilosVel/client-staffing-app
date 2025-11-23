import type { IMemberStaffingRequestTemplate } from '@/api/clients/dto/shifts-dto';
import { Button } from '@/components/ui/button';
import { TemplateSelector } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/template-selector';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';

type TemplatePickerProps = {
  memberStaffingRequestTemplates: IMemberStaffingRequestTemplate[];
  isCreateFromTemplateActionsDisabled: boolean;
  isGeocoding: boolean;
  onCreateFromTemplate: VoidFunction;
  onCustomCreate: (options: { isDraft: boolean }) => void;
  onCreateNew: VoidFunction;
  selectedTemplateId: string;
};

export function TemplatePickerStep({
  memberStaffingRequestTemplates,
  isCreateFromTemplateActionsDisabled,
  isGeocoding,
  onCreateFromTemplate,
  onCustomCreate,
  onCreateNew,
  selectedTemplateId,
}: TemplatePickerProps) {
  return (
    <>
      <StaffingRequestCard className="mb-0">
        <TemplateSelector
          memberStaffingRequestTemplates={memberStaffingRequestTemplates}
        />

        {selectedTemplateId && (
          <div className="flex flex-col md:flex-row gap-y-2 md:gap-y-0 md:gap-x-2 justify-center">
            <Button
              type="button"
              variant="outline"
              onClick={onCreateFromTemplate}
              disabled={isCreateFromTemplateActionsDisabled}
              isLoading={isGeocoding}
            >
              Create from template
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => onCustomCreate({ isDraft: true })}
              disabled={isCreateFromTemplateActionsDisabled}
              isLoading={isGeocoding}
            >
              Save as draft
            </Button>
            <Button
              type="button"
              onClick={() => onCustomCreate({ isDraft: false })}
              disabled={isCreateFromTemplateActionsDisabled}
              isLoading={isGeocoding}
            >
              Instant publish
            </Button>
          </div>
        )}
      </StaffingRequestCard>

      <div className="flex items-center my-4">
        <div className="grow border-t border-border mx-2"></div>
        <span className="text-muted-foreground">OR</span>
        <div className="grow border-t border-border mx-2"></div>
      </div>

      <Button
        variant="ghost"
        className="mx-auto block"
        onClick={onCreateNew}
        type="button"
      >
        Create new shift
      </Button>
    </>
  );
}
