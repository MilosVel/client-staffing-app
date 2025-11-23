import { useState } from 'react';
import { type UseFormReturn } from 'react-hook-form';

import type { IOutletManager } from '@/api/outlets/dto/outlets-dto';
import {
  OPEN_SHIFT_STEPS,
  type OpenShiftStep,
} from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-config';
import type { OpenShiftSchema } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-schema';
import { handleCheckMainManager } from '@/shared/utils';

export function useOpenShiftSteps({
  methods,
  outletManagersList,
}: {
  methods: UseFormReturn<OpenShiftSchema>;
  outletManagersList: IOutletManager[];
}) {
  const [currentStep, setCurrentStep] = useState(1);

  const stepNames = Object.keys(OPEN_SHIFT_STEPS) as OpenShiftStep[];
  const stepsCount = Object.keys(OPEN_SHIFT_STEPS).length;
  const currentStepName = stepNames[currentStep - 1];

  const handleGoToPreviousStep = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleGoToNextStep = async () => {
    if (currentStep === OPEN_SHIFT_STEPS.EVENT_SITE) {
      const isValid = await methods.trigger([
        'location',
        'on_site_contacts',
        'shift_type',
        'number_of_open_shifts',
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

    if (currentStep === OPEN_SHIFT_STEPS.SCHEDULE) {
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
