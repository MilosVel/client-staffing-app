import { type UseFormSetError } from 'react-hook-form';

import type { IOutletManager } from '@/api/outlets/dto/outlets-dto';
import { type Schedule } from '@/features/staffing-request/schema';
import { MANAGER_TYPES } from '@/shared/constants/manager';

export function handleValidateCustomApparel({
  selectedValues,
  setError,
  scheduleIndex,
  positionIndex,
}: {
  selectedValues: {
    apparel_footwear_id: string;
    apparel_lower_id: string;
    apparel_upper_id: string;
  };
  setError: UseFormSetError<{
    schedules: Schedule[];
  }>;
  scheduleIndex: number;
  positionIndex: number;
}) {
  if (!selectedValues.apparel_footwear_id) {
    setError(
      `schedules.${scheduleIndex}.staffing_positions.${positionIndex}.apparel_footwear_id`,
      {
        type: 'required',
        message: 'Fotwear is required',
      },
    );
  }

  if (!selectedValues.apparel_lower_id) {
    setError(
      `schedules.${scheduleIndex}.staffing_positions.${positionIndex}.apparel_lower_id`,
      {
        type: 'required',
        message: 'Lower is required',
      },
    );
  }

  if (!selectedValues.apparel_upper_id) {
    setError(
      `schedules.${scheduleIndex}.staffing_positions.${positionIndex}.apparel_upper_id`,
      {
        type: 'required',
        message: 'Upper is required',
      },
    );
  }

  return (
    !!selectedValues.apparel_footwear_id &&
    !!selectedValues.apparel_lower_id &&
    !!selectedValues.apparel_upper_id
  );
}

export function handleCheckMainManager(
  onSiteContacts: string[],
  outletManagersList: IOutletManager[],
) {
  const selectedOnsiteContactsSet = new Set(onSiteContacts);

  const selectedOnsiteContactsDetails = outletManagersList.filter((item) =>
    selectedOnsiteContactsSet.has(String(item.outlet_manager.manager_id)),
  );

  const isMainManagerSelected = selectedOnsiteContactsDetails.find(
    (item) => item.outlet_manager?.contact_type === MANAGER_TYPES.MAIN,
  );

  return typeof isMainManagerSelected !== 'undefined';
}
