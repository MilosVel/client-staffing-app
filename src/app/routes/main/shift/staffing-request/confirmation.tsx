import { useMemo } from 'react';
import { FormProvider } from 'react-hook-form';
import { useNavigate } from 'react-router';

import { appRoutes } from '@/app/config/app-routes';
import { ContentLayout } from '@/components/layouts';
import { useGetOutletManagers } from '@/features/staffing-request/api/queries';
import { SelectedStaffingSchedule } from '@/features/staffing-request/components/confirmation/selected-staffing-schedule';
import { useConfirmStaffingRequest } from '@/features/staffing-request/hooks';
import { StaffingRequestNavigationButtons } from '@/features/staffing-request/navigation/navigation-buttons';
import { SelectedEventSite } from '@/shared/components/staffing-request/selected-event-site';
import { SelectedShiftType } from '@/shared/components/staffing-request/selected-shift-type';
import { normalizeSchedule } from '@/shared/utils/staffing-request/normalize-schedule';
import { useStaffingRequestActions, useStaffingRequestData } from '@/store/';

export function StaffingRequestConfirmationRoute() {
  const navigate = useNavigate();

  const { handleChangeStaffingRequestActiveStep } = useStaffingRequestActions();

  const { data: outletManagers = [] } = useGetOutletManagers();

  const { staffingRequestData } = useStaffingRequestData();

  const {
    event_site: { selected_location, on_site_contacts },
    schedule: staffingSchedule,
    shift_type,
  } = staffingRequestData;

  const schedule = useMemo(() => {
    return normalizeSchedule(staffingSchedule);
  }, [staffingSchedule]);

  const { handleFormSubmit, isCreatingStaffingRequest, methods } =
    useConfirmStaffingRequest();

  const handleBackButtonClick = () => {
    handleChangeStaffingRequestActiveStep('staffing-request');
    navigate(appRoutes.main.staffing);
  };

  return (
    <ContentLayout className="mb-8">
      <h2 className="my-3">Review your staffing request</h2>

      <SelectedEventSite
        selectedAddress={selected_location?.formattedAddress as string}
        selectedManagersId={on_site_contacts}
        managersList={outletManagers}
      />

      <SelectedShiftType shiftType={shift_type} />

      <SelectedStaffingSchedule schedule={schedule} />

      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(handleFormSubmit)}>
          <StaffingRequestNavigationButtons
            handleGoBack={handleBackButtonClick}
            nextButtonTitle="Publish"
            isLoading={isCreatingStaffingRequest}
            shouldSaveAsDraft
          />
        </form>
      </FormProvider>
    </ContentLayout>
  );
}
