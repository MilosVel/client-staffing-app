import { useEffect } from 'react';
import { FormProvider } from 'react-hook-form';
import { Navigate, Route, Routes } from 'react-router';

import { StaffingRequestConfirmationRoute } from '@/app/routes/main/shift/staffing-request/confirmation';
import { StaffingRequestEventSiteRoute } from '@/app/routes/main/shift/staffing-request/event-site';
import { StaffingRequestScheduleRoute } from '@/app/routes/main/shift/staffing-request/schedule';
import { StaffingRequestShiftTypeRoute } from '@/app/routes/main/shift/staffing-request/shift-type';
import { ResetStaffingRequest } from '@/features/staffing-request/components/reset-staffing-request/reset-staffing-request';
import { StaffingRequestOutletDetails } from '@/features/staffing-request/components/staffing-request-outlet-details';
import {
  useCheckStaffingRequestPath,
  useStaffingRequestForm,
} from '@/features/staffing-request/hooks';
import { StaffingRequestNavigationMenu } from '@/features/staffing-request/navigation/navigation-menu';

export function StaffingRequestRoutes() {
  useCheckStaffingRequestPath();

  const { methods, handleFormSubmit, staffingRequestData, initializeFormData } =
    useStaffingRequestForm();

  useEffect(() => {
    if (staffingRequestData?.schedule?.length) {
      initializeFormData(staffingRequestData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [staffingRequestData?.schedule?.length, initializeFormData]);

  return (
    <div className="flex flex-col md:flex-row">
      <div className="px-5 md:w-1/4">
        <StaffingRequestOutletDetails />
        {methods.formState.isDirty && (
          <ResetStaffingRequest onResetForm={methods.reset} />
        )}
        <StaffingRequestNavigationMenu />
      </div>
      <div className="mx-auto w-full md:w-2/3">
        <Routes>
          <Route
            path="staffing-request"
            element={
              <FormProvider {...methods}>
                <form onSubmit={methods.handleSubmit(handleFormSubmit)}>
                  <StaffingRequestEventSiteRoute />
                  <StaffingRequestShiftTypeRoute />
                  <StaffingRequestScheduleRoute />
                </form>
              </FormProvider>
            }
          />
          <Route
            path="confirmation"
            element={<StaffingRequestConfirmationRoute />}
          />
          <Route
            path="/*"
            element={<Navigate replace to="../staffing-request" />}
          />
        </Routes>
      </div>
    </div>
  );
}
