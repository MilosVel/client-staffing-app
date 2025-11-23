import { Button } from '@/components/ui/button';
import { cn } from '@/utils/theme';

type SingleShiftRequestNavigationButtonsProps = {
  isFirstStep: boolean;
  isLastStep: boolean;
  isLoading: boolean;
  handleGoToNextStep: VoidFunction;
  handleGoToPreviousStep: VoidFunction;
  nextButtonTitle: string;
  isNextButtonHidden?: boolean;
};

export function SingleShiftRequestNavigationButtons({
  isFirstStep,
  isLastStep,
  isLoading,
  handleGoToNextStep,
  handleGoToPreviousStep,
  nextButtonTitle,
  isNextButtonHidden = false,
}: SingleShiftRequestNavigationButtonsProps) {
  return (
    <div
      className={cn('mt-6 flex items-center justify-between', {
        'justify-end': isFirstStep,
      })}
    >
      {!isFirstStep && (
        <Button
          type="button"
          onClick={handleGoToPreviousStep}
          variant="outline"
        >
          Back
        </Button>
      )}
      {!isNextButtonHidden && (
        <div className="space-x-3">
          {isLastStep && (
            <Button
              type="submit"
              disabled={isLoading}
              isLoading={isLoading}
              key="draft-button"
              id="draft-button"
              variant="ghost"
            >
              Save as draft
            </Button>
          )}
          <Button
            type={isLastStep ? 'submit' : 'button'}
            disabled={isLoading}
            isLoading={isLoading}
            onClick={isLastStep ? undefined : handleGoToNextStep}
            key={
              isLastStep
                ? `submit-${nextButtonTitle}`
                : `button-${nextButtonTitle}`
            }
          >
            {nextButtonTitle}
          </Button>
        </div>
      )}
    </div>
  );
}
