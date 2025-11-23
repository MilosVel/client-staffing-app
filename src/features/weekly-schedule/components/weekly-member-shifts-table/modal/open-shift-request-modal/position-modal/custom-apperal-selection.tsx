import { Fragment, useEffect, useMemo, useState } from 'react';
import { useFormContext } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/form/select';
import { Spinner } from '@/components/ui/spinner';
import { useGetApparels } from '@/features/staffing-request/api/queries';
import type { Schedules } from '@/features/staffing-request/schema';
import type { OpenShiftStaffingPosition } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-schema';
import { handleValidateCustomApparel } from '@/shared/utils/';
import {
  convertUppercaseToCapitalize,
  createSelectGroup,
} from '@/utils/common';

type OpenShiftCustomApperalSelectionProps = {
  handleCloseCustomChoiceModal: VoidFunction;
  scheduleIndex: number;
  handleSetCurrentPosition: React.Dispatch<
    React.SetStateAction<OpenShiftStaffingPosition>
  >;
  currentPosition: OpenShiftStaffingPosition;
  positionIndex: number;
};

export function OpenShiftCustomApperalSelection({
  handleCloseCustomChoiceModal,
  handleSetCurrentPosition,
  currentPosition,
  scheduleIndex,
  positionIndex,
}: OpenShiftCustomApperalSelectionProps) {
  const [selectedValues, setSelectedValues] = useState({
    apparel_footwear_id: '',
    apparel_lower_id: '',
    apparel_style_id: '',
    apparel_upper_id: '',
  });

  const {
    clearErrors,
    formState: { errors },
    setError,
  } = useFormContext<Schedules>();

  const { data: apparels = [], isLoading: isLoadingApparels } =
    useGetApparels();

  const currentPositionErrors =
    errors.schedules?.[scheduleIndex]?.staffing_positions?.[positionIndex];

  const apperalGroups = useMemo(() => {
    return createSelectGroup(apparels, 'type', (item) => ({
      label: item.name,
      value: String(item.id),
    }));
  }, [apparels]);

  useEffect(() => {
    if (
      currentPosition?.apparel_footwear_id &&
      currentPosition?.apparel_lower_id &&
      currentPosition?.apparel_upper_id
    ) {
      setSelectedValues({
        apparel_footwear_id: currentPosition.apparel_footwear_id,
        apparel_lower_id: currentPosition.apparel_lower_id,
        apparel_upper_id: currentPosition?.apparel_upper_id,
        apparel_style_id: currentPosition?.apparel_style_id || '',
      });
    }
  }, [
    currentPosition?.apparel_footwear_id,
    currentPosition?.apparel_lower_id,
    currentPosition?.apparel_style_id,
    currentPosition?.apparel_upper_id,
  ]);

  const handleValidateCustomChoice = () => {
    const isCustomApparelValid = handleValidateCustomApparel({
      selectedValues,
      setError,
      scheduleIndex,
      positionIndex,
    });

    if (!isCustomApparelValid) return;

    handleSetCurrentPosition((prev) => ({
      ...prev,
      ...selectedValues,
    }));

    handleCloseCustomChoiceModal();
  };

  const renderedApperalSelect = apperalGroups.map((group) => {
    const stateKey =
      `apparel_${group.label.toLowerCase()}_id` as keyof typeof selectedValues;

    return (
      <div key={group.label} className="my-2">
        <Select
          label={convertUppercaseToCapitalize(group.label)}
          placeholder={`Select ${convertUppercaseToCapitalize(group.label)}`}
          isClearable={false}
          valueId={selectedValues[stateKey]}
          error={currentPositionErrors?.[stateKey]}
          options={group.options}
          onChange={(option) => {
            const selectedValue = option as string;

            const selectedOption = group.options.find(
              (position) => position.value === option,
            )?.value;

            setSelectedValues((prevState) => ({
              ...prevState,
              [stateKey]: selectedOption ? selectedValue : '',
            }));

            clearErrors(
              `schedules.${scheduleIndex}.staffing_positions.${positionIndex}.${stateKey}`,
            );
          }}
          className="py-[11px]"
        />
      </div>
    );
  });

  if (isLoadingApparels) {
    return <Spinner fullScreen />;
  }

  return (
    <Fragment>
      <div className="my-4 grid grid-cols-1 gap-x-3">
        <div className="col-span-4">{renderedApperalSelect}</div>
      </div>

      <Button
        type="button"
        onClick={handleValidateCustomChoice}
        className="ml-auto block"
      >
        Save
      </Button>
    </Fragment>
  );
}
