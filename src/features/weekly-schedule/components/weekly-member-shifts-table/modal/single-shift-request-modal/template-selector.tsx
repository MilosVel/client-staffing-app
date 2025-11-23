import { useCallback, useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { type GroupBase } from 'react-select';

import type { IMemberStaffingRequestTemplate } from '@/api/clients/dto/shifts-dto';
import { Select } from '@/components/ui/form/select';
import { useGetApparelStyles } from '@/features/staffing-request/api/queries';
import { useTemplateSelection } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/hooks';
import type { SingleShiftSchema } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-schema';
import { useGetPositions } from '@/shared/api/queries';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { useWeeklyScheduleData } from '@/store';
import type { SelectOption } from '@/types';
import { createSelectOption } from '@/utils/common';
import { formatAddress } from '@/utils/format-address';
import { formatISOString } from '@/utils/format-date';

type TemplateSelectorProps = {
  memberStaffingRequestTemplates: IMemberStaffingRequestTemplate[];
};

export function TemplateSelector({
  memberStaffingRequestTemplates,
}: TemplateSelectorProps) {
  const methods = useFormContext<SingleShiftSchema>();

  const { data: positionsList = [] } = useGetPositions();
  const { addShiftData } = useWeeklyScheduleData();
  const { data: outlet } = useGetCurrentOutletDetails();

  const { data: apparelStyles = [] } = useGetApparelStyles();

  const { handleTemplateSelection } = useTemplateSelection({
    methods,
    memberStaffingRequestTemplates,
    positionsList,
    selectedDate: addShiftData?.date as string,
    apparelStyles,
  });

  const handleTemplateChange = useCallback(
    (value: string | string[]) => {
      handleTemplateSelection(value as string);
    },
    [handleTemplateSelection],
  );

  const memberStaffingRequestTemplatesOptions = useMemo(() => {
    return createSelectOption(memberStaffingRequestTemplates, (template) => ({
      label: template.name,
      value: String(template.id),
    }));
  }, [memberStaffingRequestTemplates]);

  const formatOptionLabel = useCallback(
    (option: SelectOption | GroupBase<SelectOption>) => {
      const selectedOption = option as SelectOption;

      const selectedTemplate = memberStaffingRequestTemplates.find(
        (item) => item.id === +selectedOption.value,
      );

      const startTime = formatISOString({
        date: selectedTemplate?.staffing_schedules?.[0]?.start_time as string,
        formatOption: 'h:mm a',
        timezone: outlet?.timezone,
      });

      const endTime = formatISOString({
        date: selectedTemplate?.staffing_schedules?.[0]?.end_time as string,
        formatOption: 'h:mm a',
        timezone: outlet?.timezone,
      });

      const selectedPosition = positionsList.find(
        (position) =>
          position.id ===
          selectedTemplate?.staffing_schedules?.[0]?.staffing_positions?.[0]
            ?.position_id,
      );

      const formattedAddress = formatAddress({
        street_number: selectedTemplate?.street_number as string,
        street: selectedTemplate?.street as string,
        city: selectedTemplate?.city as string,
        state: selectedTemplate?.state as string,
        zip: selectedTemplate?.zip as string,
      });

      return (
        <div className="flex flex-col justify-center gap-y-2">
          <p className="font-semibold text-center">{selectedTemplate?.name}</p>
          <p className="space-x-1">
            <span>{selectedPosition?.name},</span>
            <span>
              {startTime} - {endTime},
            </span>
            {selectedTemplate?.staffing_schedules?.[0]?.is_overnight && (
              <span>
                <span className="text-warning font-lexend">
                  (Overnight shift)
                </span>
                <span>,</span>
              </span>
            )}
            <span>{formattedAddress}</span>
          </p>
        </div>
      );
    },
    [memberStaffingRequestTemplates, outlet?.timezone, positionsList],
  );

  return (
    <Select
      label="Template"
      placeholder="Select template"
      options={memberStaffingRequestTemplatesOptions}
      control={methods.control}
      name="selected_template_id"
      isClearable={false}
      className="py-[11px]"
      onChange={handleTemplateChange}
      formatOptionLabel={formatOptionLabel}
    />
  );
}
