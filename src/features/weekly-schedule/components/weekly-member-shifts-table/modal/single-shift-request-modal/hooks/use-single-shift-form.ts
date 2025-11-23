import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { useGetOutletManagers } from '@/features/staffing-request/api/queries';
import { SINGLE_SHIFT_STAFFING_REQUEST_DEFAULT_DATA } from '@/features/staffing-request/config';
import type { SingleShiftSchema } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-schema';
import { createSingleShiftFormSchema } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-schema';
import { useCreateStaffingRequest } from '@/shared/api/mutations';
import { useGetShiftSettings } from '@/shared/api/queries';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { STAFFING_REQUEST_STATUS } from '@/shared/constants';
import { createSingleDayShiftPayload } from '@/shared/utils';
import { useWeeklyScheduleActions, useWeeklyScheduleData } from '@/store';

export function useSingleShiftForm() {
  const { handleToggleModal } = useWeeklyScheduleActions();

  const { data: outletManagersList = [] } = useGetOutletManagers();
  const { data: outlet } = useGetCurrentOutletDetails();
  const { data: shiftSettings } = useGetShiftSettings();

  const { addShiftData } = useWeeklyScheduleData();

  const methods = useForm<SingleShiftSchema>({
    defaultValues: SINGLE_SHIFT_STAFFING_REQUEST_DEFAULT_DATA,
    resolver: zodResolver(
      createSingleShiftFormSchema(
        addShiftData?.entries ?? [],
        outlet?.max_shift_length_in_minutes ||
          shiftSettings?.max_shift_length_in_minutes ||
          0,
      ),
    ),
    mode: 'all',
    reValidateMode: 'onChange',
    shouldFocusError: false,
  });

  const [schedules, location, location_details, on_site_contacts, shift_type] =
    methods.watch([
      'schedules',
      'location',
      'location_details',
      'on_site_contacts',
      'shift_type',
    ]);

  const { fields: scheduleFields } = useFieldArray({
    control: methods.control,
    name: 'schedules',
  });

  const {
    mutate: createStaffingRequest,
    isPending: isCreatingStaffingRequest,
  } = useCreateStaffingRequest();

  const handleSubmit = (
    isDraft: boolean,
    templateData?: { save_template: boolean; template_name: string },
  ) => {
    const payload = createSingleDayShiftPayload({
      shift_type,
      selected_location: location_details,
      on_site_contacts,
      outlet_managers: outletManagersList,
      outlet_id: outlet?.id as number,
      shift_location_type: location.shift_location_type,
      parking_type: location.parking_type,
      location_instructions: location.location_instructions,
      save_template: templateData?.save_template ?? false,
      template_name: templateData?.template_name ?? '',
      schedule: schedules,
      member_id: addShiftData?.memberId as number,
      start_date: addShiftData?.date as string,
      timezone: location.timezone as string,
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
        handleToggleModal('addShift');
      },
    });
  };

  const handleFormSubmit = (
    data: SingleShiftSchema,
    e?: React.BaseSyntheticEvent,
  ) => {
    const formSubmitter = (e?.nativeEvent as SubmitEvent)?.submitter?.id;
    const isDraft = formSubmitter === 'draft-button';
    handleSubmit(isDraft, data);
  };

  const handleCustomCreate = ({ isDraft }: { isDraft: boolean }) => {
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
    handleCustomCreate,
    shiftType: shift_type,
  };
}
