import { useState } from 'react';
import { type UseFormReturn } from 'react-hook-form';

import type { IOutletManager } from '@/api/outlets/dto/outlets-dto';
import type { SingleShiftSchema } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-schema';
import {
  getSingleShiftRequestSteps,
  type SingleShiftStaffingRequestStep,
} from '@/features/weekly-schedule/utils/get-single-shift-request-steps';
import { handleCheckMainManager } from '@/shared/utils';

export function useSingleShiftSteps({
  methods,
  outletManagersList,
  isTemplatesTruthy,
}: {
  methods: UseFormReturn<SingleShiftSchema>;
  outletManagersList: IOutletManager[];
  isTemplatesTruthy: boolean;
}) {
  const [currentStep, setCurrentStep] = useState(1);

  const steps = getSingleShiftRequestSteps(isTemplatesTruthy);

  const stepNames = Object.keys(steps);
  const stepsCount = Object.keys(steps).length;
  const currentStepName = stepNames[
    currentStep - 1
  ] as SingleShiftStaffingRequestStep;

  const handleGoToPreviousStep = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleGoToNextStep = async () => {
    if (currentStep === steps.EVENT_SITE) {
      const isValid = await methods.trigger([
        'location',
        'on_site_contacts',
        'shift_type',
      ]);

      if (!isValid) return;

      const isMainManagerSelected = handleCheckMainManager(
        methods.getValues('on_site_contacts'),
        outletManagersList,
      );

      if (!isMainManagerSelected) {
        methods.setError('on_site_contacts', {
          message: 'Main manager is required',
        });
        return;
      }

      methods.clearErrors('on_site_contacts');
    }

    if (currentStep === steps.SCHEDULE) {
      const isValid = await methods.trigger('schedules');

      if (!isValid) return;
    }

    setCurrentStep((prev) => prev + 1);
  };

  return {
    currentStep,
    stepsCount,
    currentStepName,
    handleGoToPreviousStep,
    handleGoToNextStep,
    setCurrentStep,
  };
}
