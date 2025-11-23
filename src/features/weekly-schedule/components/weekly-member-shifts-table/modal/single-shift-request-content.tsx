import { useEffect } from 'react';
import { FormProvider } from 'react-hook-form';

import { ContentLayout } from '@/components/layouts';
import { Spinner } from '@/components/ui/spinner';
import { useGetOutletManagers } from '@/features/staffing-request/api/queries';
import { SINGLE_SHIFT_STAFFING_REQUEST_DEFAULT_DATA } from '@/features/staffing-request/config';
import { useGetMemberStaffingRequestTemplates } from '@/features/weekly-schedule/api/queries';
import {
  useSingleShiftForm,
  useSingleShiftSteps,
} from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/hooks';
import { SingleShiftRequestNavigationButtons } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-request-navigation-buttons';
import { ConfirmationStep } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/steps/confirmation-step';
import { EventSiteStep } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/steps/event-site-step';
import { ScheduleStep } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/steps/schedule-step';
import { ShiftTypeStep } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/steps/shift-type-step';
import { TemplatePickerStep } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/steps/template-picker-step';
import { useAutocomplete, useDisclosure } from '@/hooks';
import { useGetMemberShiftPositionCharges } from '@/shared/api/queries';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { processSingleShiftChargeData } from '@/shared/utils/process-charges-data';
import { usePermissionsData, useWeeklyScheduleData } from '@/store';
import { formatDateToUTC, generateStartDate } from '@/utils/format-date';

export function SingleShiftRequestContent() {
  const { toggle: toggleIsAddressOpen, isOpen: isAddressOpen } =
    useDisclosure();

  const { data: outletManagersList = [] } = useGetOutletManagers();

  const { data: outlet } = useGetCurrentOutletDetails();

  const { addShiftData, isShiftModalOpen } = useWeeklyScheduleData();

  const { permissions } = usePermissionsData();

  const {
    data: memberStaffingRequestTemplates = [],
    isLoading: isLoadingMemberStaffingRequestTemplates,
  } = useGetMemberStaffingRequestTemplates({
    filters: {
      start_date: addShiftData?.date as string,
      member_id: addShiftData?.memberId,
      outlet_id: outlet?.id as number,
    },
  });

  const {
    methods,
    schedules,
    locationDetails,
    onSiteContacts,
    scheduleFields,
    isCreatingStaffingRequest,
    handleFormSubmit,
    handleCustomCreate,
    shiftType,
  } = useSingleShiftForm();

  const isTemplatesTruthy = memberStaffingRequestTemplates?.length > 0;
  const selectedTemplateId = methods.watch('selected_template_id');
  const initialAddress = methods.watch('initial_address') ?? '';

  const {
    currentStep,
    stepsCount,
    currentStepName,
    handleGoToPreviousStep,
    handleGoToNextStep,
    setCurrentStep,
  } = useSingleShiftSteps({ isTemplatesTruthy, methods, outletManagersList });

  const { isGeocoding } = useAutocomplete({
    onLocationSelect: (place: google.maps.places.Place | null) => {
      methods.setValue('location_details', place);
    },
    geocodingInput: selectedTemplateId ? initialAddress : undefined,
  });

  const {
    mutate: handleRequestMemberShiftPositionCharges,
    isPending: isRequestingMemberShiftCharges,
  } = useGetMemberShiftPositionCharges();

  useEffect(() => {
    if (isShiftModalOpen && !isTemplatesTruthy) {
      methods.reset(SINGLE_SHIFT_STAFFING_REQUEST_DEFAULT_DATA);
      setCurrentStep(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isShiftModalOpen, isTemplatesTruthy]);

  const handleCreateNewShift = () => {
    methods.reset(SINGLE_SHIFT_STAFFING_REQUEST_DEFAULT_DATA);
    handleGoToNextStep();
  };

  const handleCreateFromTemplate = () => {
    const positionId = schedules[0].staffing_positions[0].position_id;

    if (!positionId && !permissions?.shift?.member_prices?.read) {
      handleGoToNextStep();
      return;
    }

    const startTime = generateStartDate(
      new Date(addShiftData?.date as string),
      schedules[0].start_time,
    );

    handleRequestMemberShiftPositionCharges(
      {
        payload: {
          member_id: addShiftData?.memberId as number,
          outlet_timezone: outlet?.timezone as string,
          position_ids: [+positionId],
          shift_start_time: formatDateToUTC(startTime, outlet?.timezone),
          shift_type: shiftType,
        },
      },
      {
        onSuccess: (data) => {
          const processedSingleShiftChargeData =
            processSingleShiftChargeData(data);

          const updatedSchedules = schedules.map((schedule, scheduleIndex) => {
            if (scheduleIndex === 0) {
              return {
                ...schedule,
                staffing_positions: schedule.staffing_positions.map(
                  (position, positionIndex) => {
                    if (positionIndex === 0) {
                      return {
                        ...position,
                        processedChargeData: processedSingleShiftChargeData,
                      };
                    }
                    return position;
                  },
                ),
              };
            }
            return schedule;
          });

          methods.setValue('schedules', updatedSchedules);
          handleGoToNextStep();
        },
      },
    );
  };

  const isCreateFromTemplateActionsDisabled =
    isCreatingStaffingRequest || isGeocoding || isRequestingMemberShiftCharges;

  return (
    <ContentLayout className="mx-0 mt-0 min-h-96 px-0">
      {isLoadingMemberStaffingRequestTemplates ? (
        <Spinner fullScreen />
      ) : (
        <>
          <div className="mb-4">
            <p className="text-sm text-muted-foreground">
              Step {currentStep} of {stepsCount}
            </p>
          </div>
          <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(handleFormSubmit)}>
              {currentStepName === 'TEMPLATE_PICK' && (
                <TemplatePickerStep
                  memberStaffingRequestTemplates={
                    memberStaffingRequestTemplates
                  }
                  isCreateFromTemplateActionsDisabled={
                    isCreateFromTemplateActionsDisabled
                  }
                  isGeocoding={isGeocoding}
                  onCreateFromTemplate={handleCreateFromTemplate}
                  onCustomCreate={handleCustomCreate}
                  onCreateNew={handleCreateNewShift}
                  selectedTemplateId={selectedTemplateId}
                />
              )}
              {currentStepName === 'EVENT_SITE' && (
                <>
                  <EventSiteStep
                    isAddressOpen={isAddressOpen}
                    toggleIsAddressOpen={toggleIsAddressOpen}
                  />
                  <ShiftTypeStep />
                </>
              )}
              {currentStepName === 'SCHEDULE' && (
                <ScheduleStep
                  scheduleFields={scheduleFields}
                  schedules={schedules}
                />
              )}
              {currentStepName === 'CONFIRMATION' && (
                <ConfirmationStep
                  locationDetails={locationDetails}
                  onSiteContacts={onSiteContacts}
                  outletManagersList={outletManagersList}
                  schedules={schedules}
                  shiftType={shiftType}
                />
              )}
              <SingleShiftRequestNavigationButtons
                handleGoToNextStep={handleGoToNextStep}
                handleGoToPreviousStep={handleGoToPreviousStep}
                isFirstStep={currentStep === 1}
                isLastStep={currentStep === stepsCount}
                isLoading={isCreatingStaffingRequest}
                nextButtonTitle={
                  currentStep === stepsCount ? 'Publish' : 'Next'
                }
                isNextButtonHidden={isTemplatesTruthy && currentStep === 1}
              />
            </form>
          </FormProvider>
        </>
      )}
    </ContentLayout>
  );
}
