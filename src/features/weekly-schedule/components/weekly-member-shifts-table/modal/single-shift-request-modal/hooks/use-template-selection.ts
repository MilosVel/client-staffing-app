import { type UseFormReturn } from 'react-hook-form';

import type { IPosition } from '@/api/clients/dto/base-dto';
import type {
  IApparelStyles,
  IMemberStaffingRequestTemplate,
} from '@/api/clients/dto/shifts-dto';
import type {
  SingleShiftSchedule,
  SingleShiftSchema,
  SingleShiftStaffingPosition,
} from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-schema';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { formatAddress } from '@/utils/format-address';
import { formatISOString } from '@/utils/format-date';

const mapApparelField = (
  templatePosition:
    | IMemberStaffingRequestTemplate['staffing_schedules'][0]['staffing_positions'][0]
    | undefined,
  fieldName:
    | 'apparel_footwear_id'
    | 'apparel_upper_id'
    | 'apparel_lower_id'
    | 'apparel_style_id',
): string | undefined => {
  if (!templatePosition) {
    return undefined;
  }

  if (templatePosition.apparel_from_description) {
    return undefined;
  }

  const fieldValue = templatePosition[fieldName];

  if (!fieldValue) {
    return undefined;
  }

  return String(fieldValue);
};

export function useTemplateSelection({
  methods,
  memberStaffingRequestTemplates,
  positionsList,
  apparelStyles,
  selectedDate,
}: {
  methods: UseFormReturn<SingleShiftSchema>;
  memberStaffingRequestTemplates: IMemberStaffingRequestTemplate[];
  positionsList: IPosition[];
  apparelStyles: IApparelStyles[];
  selectedDate: string;
}) {
  const { data: outlet } = useGetCurrentOutletDetails();

  const handleTemplateSelection = (templateId: string) => {
    const selectedTemplate = memberStaffingRequestTemplates.find(
      (item) => item.id === +templateId,
    );

    const formattedAddress = formatAddress({
      street_number: selectedTemplate?.street_number as string,
      street: selectedTemplate?.street as string,
      city: selectedTemplate?.city as string,
      state: selectedTemplate?.state as string,
      zip: selectedTemplate?.zip as string,
    });

    const selectedPosition = positionsList.find(
      (position) =>
        position.id ===
        selectedTemplate?.staffing_schedules?.[0]?.staffing_positions?.[0]
          ?.position_id,
    );

    // Extract template position for easier access
    const templatePosition =
      selectedTemplate?.staffing_schedules?.[0]?.staffing_positions?.[0];

    const selectedApparelStyleId = templatePosition?.apparel_style_id;

    const selectedApparelName = apparelStyles.find(
      (apparel) => apparel.id === selectedApparelStyleId,
    )?.name;

    const onSiteContacts = [String(selectedTemplate?.primary_contact_id)];

    if (selectedTemplate?.secondary_contact_id) {
      onSiteContacts.push(String(selectedTemplate?.secondary_contact_id));
    }

    methods.reset({
      on_site_contacts: onSiteContacts,
      location: {
        location_instructions: selectedTemplate?.location_instructions,
        street: selectedTemplate?.street,
        shift_location_type: selectedTemplate?.location_type,
        parking_type: selectedTemplate?.parking_type,
        timezone: selectedTemplate?.timezone,
      },
      location_details: null,
      initial_address: formattedAddress,
      selected_template_id: templateId,
      shift_type: selectedTemplate?.shift_type,
      schedules: [
        {
          name: selectedTemplate?.staffing_schedules?.[0]?.name,
          start_date: undefined,
          repeat_end_date: null,
          dates: [selectedDate],
          start_time: formatISOString({
            date: selectedTemplate?.staffing_schedules?.[0]
              ?.start_time as string,
            formatOption: 'h:mm a',
            timezone: outlet?.timezone,
          }),
          end_time: formatISOString({
            date: selectedTemplate?.staffing_schedules?.[0]?.end_time as string,
            formatOption: 'h:mm a',
            timezone: outlet?.timezone,
          }),
          is_repeating: false,
          repeat_days: null,
          staffing_positions: [
            {
              apparel_name: templatePosition?.apparel_from_description
                ? ''
                : (selectedApparelName ?? 'Custom'),
              apparel_description: templatePosition?.apparel_from_description
                ? templatePosition?.apparel_description
                : '',
              apparel_footwear_id: mapApparelField(
                templatePosition,
                'apparel_footwear_id',
              ),
              apparel_lower_id: mapApparelField(
                templatePosition,
                'apparel_lower_id',
              ),
              apparel_style_id: mapApparelField(
                templatePosition,
                'apparel_style_id',
              ),
              apparel_upper_id: mapApparelField(
                templatePosition,
                'apparel_upper_id',
              ),
              hourly_charge: String(templatePosition?.hourly_charge ?? '22'), // TODO: CHANGE WITH BACKEND CONTRACT!
              instructions: String(templatePosition?.instructions),
              position_id: String(selectedPosition?.id),
              position_name: selectedPosition?.name,
              requisites: String(templatePosition?.requisites),
            },
          ] as SingleShiftStaffingPosition[],
        } as SingleShiftSchedule,
      ],
      template_name: '',
      save_template: true,
    });
  };

  return {
    handleTemplateSelection,
  };
}
