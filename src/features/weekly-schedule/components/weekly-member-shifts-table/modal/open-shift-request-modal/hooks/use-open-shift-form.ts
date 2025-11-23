import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { useGetOutletManagers } from '@/features/staffing-request/api/queries';
import { OPEN_SHIFT_REQUEST_DEFAULT_DATA } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-config';
import type {
  OpenShiftLocation,
  OpenShiftSchema,
} from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-schema';
import { createOpenShiftFormSchema } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-schema';
import { useCreateStaffingRequest } from '@/shared/api/mutations';
import { useGetShiftSettings } from '@/shared/api/queries';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { STAFFING_REQUEST_STATUS } from '@/shared/constants';
import { createOpenShiftPayload } from '@/shared/utils';
import { useWeeklyScheduleActions, useWeeklyScheduleData } from '@/store';

export function useOpenShiftForm() {
  const { handleToggleModal } = useWeeklyScheduleActions();

  const { data: outletManagersList = [] } = useGetOutletManagers();
  const { data: outlet } = useGetCurrentOutletDetails();
  const { data: shiftSettings } = useGetShiftSettings();

  const { addOpenShiftData } = useWeeklyScheduleData();

  const methods = useForm<OpenShiftSchema>({
    defaultValues: OPEN_SHIFT_REQUEST_DEFAULT_DATA,
    resolver: zodResolver(
      createOpenShiftFormSchema(
        [],
        outlet?.max_shift_length_in_minutes ||
          shiftSettings?.max_shift_length_in_minutes ||
          0,
      ),
    ),
    mode: 'all',
    reValidateMode: 'onChange',
    shouldFocusError: false,
  });

  const schedules = methods.watch('schedules');
  const location = methods.watch('location') as OpenShiftLocation;
  const location_details = methods.watch('location_details');
  const on_site_contacts = methods.watch('on_site_contacts') as string[];
  const shift_type = methods.watch('shift_type') as string;
  const number_of_open_shifts = methods.watch(
    'number_of_open_shifts',
  ) as string;

  const { fields: scheduleFields } = useFieldArray({
    control: methods.control,
    name: 'schedules',
  });

  const {
    mutate: createStaffingRequest,
    isPending: isCreatingStaffingRequest,
  } = useCreateStaffingRequest();

  const handleSubmit = (isDraft: boolean) => {
    if (!location || !shift_type || !number_of_open_shifts || !schedules) {
      return;
    }

    const payload = createOpenShiftPayload({
      shift_type,
      selected_location: location_details,
      on_site_contacts,
      outlet_managers: outletManagersList,
      outlet_id: outlet?.id as number,
      shift_location_type: location.shift_location_type,
      parking_type: location.parking_type,
      location_instructions: location.location_instructions,
      number_of_open_shifts,
      schedule: schedules,
      start_date: addOpenShiftData?.date as string,
      timezone: location.timezone || '',
      status: isDraft
        ? STAFFING_REQUEST_STATUS.DRAFT
        : STAFFING_REQUEST_STATUS.PUBLISHED,
      break_after_work_period_in_minutes:
        outlet?.break_after_work_period_in_minutes || 0,
      break_from_outlet: outlet?.break_type || '',
      break_duration_in_minutes: outlet?.break_duration_in_minutes || 0,
    });

    createStaffingRequest(payload, {
      onSuccess: () => {
        toast.success(isDraft ? 'Shift saved as draft' : 'Shift is created!');
        handleToggleModal('addOpenShift');
      },
    });
  };

  const handleFormSubmit = (
    _: OpenShiftSchema,
    e?: React.BaseSyntheticEvent,
  ) => {
    const formSubmitter = (e?.nativeEvent as SubmitEvent)?.submitter?.id;
    const isDraft = formSubmitter === 'draft-button';
    handleSubmit(isDraft);
  };

  return {
    methods,
    schedules,
    location,
    locationDetails: location_details,
    onSiteContacts: on_site_contacts,
    scheduleFields,
    isCreatingStaffingRequest,
    handleFormSubmit,
    shiftType: shift_type,
    numberOfOpenShifts: number_of_open_shifts,
  };
}
