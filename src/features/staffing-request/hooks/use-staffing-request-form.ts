import { zodResolver } from '@hookform/resolvers/zod';
import { useCallback } from 'react';
import type { Resolver } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';

import { appRoutes } from '@/app/config/app-routes';
import { useGetOutletManagers } from '@/features/staffing-request/api/queries';
import {
  DEFAULT_LOCATION,
  DEFAULT_SCHEDULE,
} from '@/features/staffing-request/config';
import type { Schedules } from '@/features/staffing-request/schema';
import { createStaffingRequestFormSchema } from '@/features/staffing-request/schema';
import { useGetShiftSettings } from '@/shared/api/queries';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { SHIFT_TYPE } from '@/shared/constants';
import {
  handleCheckMainManager,
  normalizeSchedule,
} from '@/shared/utils/staffing-request';
import {
  STAFFING_REQUEST_ACTIVE_STEP,
  useStaffingRequestActions,
  useStaffingRequestData,
} from '@/store';

export function useStaffingRequestForm() {
  const navigate = useNavigate();
  const { data: outletManagersList = [] } = useGetOutletManagers();
  const { data: outlet } = useGetCurrentOutletDetails();
  const { data: shiftSettings } = useGetShiftSettings();

  const { staffingRequestData } = useStaffingRequestData();
  const {
    handleChangeStaffingRequestCompletedStep,
    handleChangeStaffingRequestActiveStep,
    handleAddStaffingRequestSchedule,
    handleAddStaffingRequestLocation,
    handleAddOnsiteContacts,
    handleAddShiftType,
  } = useStaffingRequestActions();

  const methods = useForm<Schedules>({
    defaultValues: {
      schedules: [DEFAULT_SCHEDULE],
      on_site_contacts: [] as string[],
      shift_type: SHIFT_TYPE.REGULAR,
      location: DEFAULT_LOCATION,
      location_details: null as google.maps.places.Place | null,
    } as Schedules,
    resolver: zodResolver(
      createStaffingRequestFormSchema(
        outlet?.max_shift_length_in_minutes ||
          shiftSettings?.max_shift_length_in_minutes ||
          0,
      ),
    ) as Resolver<Schedules>,
    mode: 'all',
    reValidateMode: 'onChange',
    shouldFocusError: false,
  });

  const handleFormSubmit = (data: Schedules) => {
    const isMainManagerSelected = handleCheckMainManager(
      data.on_site_contacts,
      outletManagersList,
    );

    if (!isMainManagerSelected) {
      methods.setError('on_site_contacts', {
        message: 'Main manager is required',
      });
      return;
    }

    methods.clearErrors('on_site_contacts');

    handleChangeStaffingRequestCompletedStep('staffing-request');
    handleChangeStaffingRequestActiveStep('confirmation');
    handleAddStaffingRequestSchedule(data.schedules);

    handleAddStaffingRequestLocation({
      parking_type: data.location.parking_type,
      shift_location_type: data.location.shift_location_type,
      location_instructions: data.location.location_instructions,
      selected_location: methods.watch('location_details'),
      timezone: data.location.timezone,
    });

    handleAddOnsiteContacts({ on_site_contacts: data.on_site_contacts });

    handleAddShiftType({ shift_type: data.shift_type });

    navigate(
      `${appRoutes.main.staffing}/${STAFFING_REQUEST_ACTIVE_STEP.CONFIRMATION}`,
    );
  };

  const initializeFormData = useCallback(
    (data: typeof staffingRequestData) => {
      const {
        on_site_contacts,
        location_instructions,
        parking_type,
        shift_location_type,
        selected_location,
        timezone,
      } = data.event_site;

      const formData = {
        schedules: normalizeSchedule(data.schedule),
        location: {
          location_instructions,
          parking_type:
            typeof parking_type !== 'undefined' ? String(parking_type) : '',
          shift_location_type:
            typeof shift_location_type !== 'undefined'
              ? String(shift_location_type)
              : '',
          street: selected_location?.formattedAddress
            ? String(selected_location?.formattedAddress)
            : '',
          timezone,
        },
        shift_type: data.shift_type,
        on_site_contacts,
        location_details: selected_location,
      };

      methods.reset(formData);
    },
    [methods],
  );

  return { methods, handleFormSubmit, staffingRequestData, initializeFormData };
}
