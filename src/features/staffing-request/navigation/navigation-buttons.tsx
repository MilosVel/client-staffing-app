import { Button } from '@/components/ui/button';
import { cn } from '@/utils/theme';

type StaffingRequestNavigationButtonsProps = {
  nextButtonTitle?: string;
  handleGoBack?: VoidFunction;
  isLoading?: boolean;
  shouldSaveAsDraft?: boolean;
};

export function StaffingRequestNavigationButtons({
  nextButtonTitle = 'Next',
  handleGoBack,
  isLoading,
  shouldSaveAsDraft,
}: StaffingRequestNavigationButtonsProps) {
  return (
    <div
      className={cn('mt-8 flex items-center justify-end gap-x-3', {
        'justify-between': !!handleGoBack,
      })}
    >
      {handleGoBack && (
        <Button type="button" onClick={handleGoBack} variant="ghost">
          Back
        </Button>
      )}
      <div className="space-x-3">
        {shouldSaveAsDraft && (
          <Button
            type="submit"
            variant="ghost"
            isLoading={isLoading}
            disabled={isLoading}
            id="draft-button"
          >
            Save as draft
          </Button>
        )}
        <Button
          type="submit"
          isLoading={isLoading}
          disabled={isLoading}
          id="publish-button"
        >
          {nextButtonTitle}
        </Button>
      </div>
    </div>
  );
}
