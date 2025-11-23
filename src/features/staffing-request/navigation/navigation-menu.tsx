import { Check } from 'lucide-react';
import { useNavigate } from 'react-router';

import { staffingRequestNavigationLinks } from '@/features/staffing-request/config';
import { useGetStaffingRequestPath } from '@/features/staffing-request/hooks';
import type { StaffingRequestActiveStep } from '@/store/';
import { useStaffingRequestActions, useStaffingRequestData } from '@/store/';
import { convertKebabCaseToCapitalize } from '@/utils/common';
import { cn } from '@/utils/theme';

export function StaffingRequestNavigationMenu() {
  const { handleChangeStaffingRequestActiveStep } = useStaffingRequestActions();

  const navigate = useNavigate();

  const { staffingRequestSteps } = useStaffingRequestData();

  const { activePath } = useGetStaffingRequestPath();
  const { completed, active } = staffingRequestSteps;

  const handleShiftNavigationClick =
    (isCurrentPathActive: boolean, currentStep: StaffingRequestActiveStep) =>
    () => {
      if (isCurrentPathActive) return;
      navigate(currentStep);
      handleChangeStaffingRequestActiveStep(currentStep);
    };

  const renderedStaffingRequestSteps = staffingRequestNavigationLinks.map(
    (step) => {
      const currentStep = step.name.toLowerCase() as StaffingRequestActiveStep;
      const isCurrentStepCompleted = completed.includes(currentStep);
      const isStepActive = active === currentStep;
      const isCurrentPathActive = currentStep === activePath;

      const Icon = step.icon;

      const currentStepIcon = isCurrentStepCompleted ? (
        <Check strokeWidth={2} className="size-4 text-success" />
      ) : (
        <Icon
          strokeWidth={2}
          className={cn('size-4', {
            'text-tab-active': isCurrentPathActive || isCurrentStepCompleted,
            'text-tab-inactive':
              !isCurrentPathActive && !isCurrentStepCompleted,
          })}
        />
      );

      return (
        <li key={currentStep}>
          <button
            disabled={!isCurrentStepCompleted && !isStepActive}
            onClick={handleShiftNavigationClick(
              isCurrentPathActive,
              currentStep,
            )}
            className={cn(
              'pr-30 just my-1 flex cursor-pointer items-center gap-x-3 rounded-md py-2 pl-4 text-muted-foreground',
              {
                'w-full bg-primary/10': isStepActive,
                'cursor-default':
                  isCurrentPathActive || !isCurrentStepCompleted,
                'text-foreground': isStepActive || isCurrentStepCompleted,
              },
            )}
          >
            <div className="rounded-full bg-muted p-2">{currentStepIcon}</div>
            <p className="text-left font-lexend">
              {convertKebabCaseToCapitalize(currentStep)}
            </p>
          </button>
        </li>
      );
    },
  );

  return (
    <nav className="mt-5">
      <ul className="grid grid-cols-2 gap-x-4 md:flex md:flex-col">
        {renderedStaffingRequestSteps}
      </ul>
    </nav>
  );
}
