import { useEffect } from 'react';
import { FormProvider } from 'react-hook-form';

import { ContentLayout } from '@/components/layouts';
import { useGetOutletManagers } from '@/features/staffing-request/api/queries';
import { useOpenShiftForm } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/hooks/use-open-shift-form';
import { useOpenShiftSteps } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/hooks/use-open-shift-steps';
import { OPEN_SHIFT_REQUEST_DEFAULT_DATA } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-config';
import { OpenShiftNavigationButtons } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-navigation-buttons';
import { OpenShiftConfirmationStep } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/steps/confirmation-step';
import { OpenShiftEventSiteStep } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/steps/event-site-step';
import { OpenShiftScheduleStep } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/steps/schedule-step';
import { OpenShiftTypeStep } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/steps/shift-type-step';
import { useDisclosure } from '@/hooks';
import { useWeeklyScheduleData } from '@/store';

export function AddOpenShiftContent() {
  const { toggle: toggleIsAddressOpen, isOpen: isAddressOpen } =
    useDisclosure();

  const { data: outletManagersList = [] } = useGetOutletManagers();

  const { isShiftModalOpen } = useWeeklyScheduleData();

  const {
    methods,
    schedules,
    locationDetails,
    onSiteContacts,
    scheduleFields,
    isCreatingStaffingRequest,
    handleFormSubmit,
    shiftType,
    numberOfOpenShifts,
  } = useOpenShiftForm();

  const {
    currentStep,
    stepsCount,
    currentStepName,
    handleGoToPreviousStep,
    handleGoToNextStep,
    setCurrentStep,
  } = useOpenShiftSteps({
    methods,
    outletManagersList,
  });

  useEffect(() => {
    if (isShiftModalOpen) {
      methods.reset(OPEN_SHIFT_REQUEST_DEFAULT_DATA);
      setCurrentStep(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isShiftModalOpen]);

  return (
    <ContentLayout className="mx-0 mt-0 min-h-96 px-0">
      <>
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">
            Step {currentStep} of {stepsCount}
          </p>
        </div>
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(handleFormSubmit)}>
            {currentStepName === 'EVENT_SITE' && (
              <>
                <OpenShiftEventSiteStep
                  isAddressOpen={isAddressOpen}
                  toggleIsAddressOpen={toggleIsAddressOpen}
                />
                <OpenShiftTypeStep />
              </>
            )}
            {currentStepName === 'SCHEDULE' && (
              <OpenShiftScheduleStep
                scheduleFields={scheduleFields}
                schedules={schedules}
              />
            )}
            {currentStepName === 'CONFIRMATION' && (
              <OpenShiftConfirmationStep
                locationDetails={locationDetails}
                onSiteContacts={onSiteContacts}
                outletManagersList={outletManagersList}
                schedules={schedules}
                shiftType={shiftType}
                numberOfOpenShifts={numberOfOpenShifts}
              />
            )}
            <OpenShiftNavigationButtons
              isFirstStep={currentStep === 1}
              isLastStep={currentStep === stepsCount}
              isLoading={isCreatingStaffingRequest}
              handleGoToNextStep={handleGoToNextStep}
              handleGoToPreviousStep={handleGoToPreviousStep}
              nextButtonTitle={currentStep === stepsCount ? 'Publish' : 'Next'}
              isNextButtonHidden={false}
            />
          </form>
        </FormProvider>
      </>
    </ContentLayout>
  );
}
