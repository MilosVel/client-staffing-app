import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';

import { appRoutes } from '@/app/config/app-routes';
import { useGetOutletManagers } from '@/features/staffing-request/api/queries';
import { DEFAULT_TEMPLATE } from '@/features/staffing-request/config';
import type { TemplateCreateSchema } from '@/features/staffing-request/schema';
import { templateCreateSchema } from '@/features/staffing-request/schema';
import { useCreateStaffingRequest } from '@/shared/api/mutations';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { STAFFING_REQUEST_STATUS } from '@/shared/constants';
import { createStaffingRequestPayload } from '@/shared/utils';
import { useStaffingRequestActions, useStaffingRequestData } from '@/store/';

export function useConfirmStaffingRequest() {
  const navigate = useNavigate();

  const { data: outlet } = useGetCurrentOutletDetails();

  const { data: outletManagers = [] } = useGetOutletManagers();

  const methods = useForm<TemplateCreateSchema>({
    defaultValues: {
      ...DEFAULT_TEMPLATE,
      save_template: false,
    },
    resolver: zodResolver(templateCreateSchema),
  });

  const { staffingRequestData } = useStaffingRequestData();

  const {
    event_site: {
      location_instructions,
      selected_location,
      shift_location_type,
      on_site_contacts,
      parking_type,
      timezone,
    },
    shift_type,
    schedule,
  } = staffingRequestData;

  const { clearStaffingRequestStore } = useStaffingRequestActions();
  const {
    mutate: createStaffingRequest,
    isPending: isCreatingStaffingRequest,
  } = useCreateStaffingRequest();

  const handleFormSubmit = (
    data: TemplateCreateSchema,
    e?: React.BaseSyntheticEvent,
  ) => {
    const formSubmitter = (e?.nativeEvent as SubmitEvent)?.submitter?.id;
    const isDraft = formSubmitter === 'draft-button';

    const payload = createStaffingRequestPayload({
      selected_location,
      on_site_contacts,
      outlet_managers: outletManagers,
      outlet_id: outlet?.id as number,
      shift_location_type: shift_location_type || '',
      parking_type: parking_type || '',
      location_instructions,
      shift_type,
      save_template: data.save_template,
      template_name: data.template_name,
      schedule,
      timezone,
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
        clearStaffingRequestStore();
        navigate(appRoutes.main.weeklySchedule);
        const toastMessage = isDraft
          ? 'Staffing request saved as draft'
          : 'Staffing request completed!';
        toast.success(toastMessage);
      },
    });
  };

  return {
    methods,
    handleFormSubmit,
    isCreatingStaffingRequest,
  };
}
