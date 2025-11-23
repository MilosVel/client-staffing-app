import { type UseFormSetError } from 'react-hook-form';

import { STAFFING_POSITION_STEPS } from '@/features/staffing-request/config';
import type {
  Schedule,
  StaffingPosition,
} from '@/features/staffing-request/schema';
import type { SingleShiftStaffingPosition } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-schema';

export function useValidateStaffingPosition({
  currentPosition,
  setError,
  scheduleIndex,
  positionIndex,
  positionFields,
  currentStep,
  isPredefinedApparelVisible = true,
}: {
  currentPosition: StaffingPosition | SingleShiftStaffingPosition;
  setError: UseFormSetError<{
    schedules: Schedule[];
  }>;
  scheduleIndex: number;
  positionIndex: number;
  positionFields: StaffingPosition[] | SingleShiftStaffingPosition[];
  currentStep: number;
  isPredefinedApparelVisible?: boolean;
}) {
  const handleValidateStaffSelection = () => {
    if (!currentPosition.position_id) {
      setError(
        `schedules.${scheduleIndex}.staffing_positions.${positionFields.length}.position_id`,
        {
          type: 'manual',
          message: 'Position is required',
        },
      );
    }

    return !!currentPosition.position_id;
  };

  const handleValidateApparelSelection = () => {
    if (isPredefinedApparelVisible) {
      if (!currentPosition.apparel_footwear_id) {
        setError(
          `schedules.${scheduleIndex}.staffing_positions.${positionIndex}.apparel_footwear_id`,
          {
            type: 'required',
            message: 'Fotwear is required',
          },
        );
      }

      if (!currentPosition.apparel_lower_id) {
        setError(
          `schedules.${scheduleIndex}.staffing_positions.${positionIndex}.apparel_lower_id`,
          {
            type: 'required',
            message: 'Lower is required',
          },
        );
      }

      if (!currentPosition.apparel_upper_id) {
        setError(
          `schedules.${scheduleIndex}.staffing_positions.${positionIndex}.apparel_upper_id`,
          {
            type: 'required',
            message: 'Upper is required',
          },
        );
      }

      return (
        !!currentPosition.apparel_footwear_id &&
        !!currentPosition.apparel_lower_id &&
        !!currentPosition.apparel_upper_id
      );
    } else {
      const trimmedDescription = currentPosition.apparel_description?.trim();
      if (!trimmedDescription) {
        setError(
          `schedules.${scheduleIndex}.staffing_positions.${positionIndex}.apparel_description`,
          {
            type: 'required',
            message: 'What to wear description is required',
          },
        );
      }

      return !!trimmedDescription;
    }
  };

  const handleValidateInstructionSelection = () => {
    if (!currentPosition.instructions) {
      setError(
        `schedules.${scheduleIndex}.staffing_positions.${positionIndex}.instructions`,
        {
          type: 'required',
          message: 'What is expected from employee is required',
        },
      );
    }

    if (!currentPosition.requisites) {
      setError(
        `schedules.${scheduleIndex}.staffing_positions.${positionIndex}.requisites`,
        {
          type: 'required',
          message: 'What to bring is required',
        },
      );
    }

    return !!currentPosition.instructions && !!currentPosition.requisites;
  };

  const handleValidateStaffingPosition = () => {
    if (currentStep === STAFFING_POSITION_STEPS.STAFF_AND_POSITIONS) {
      return handleValidateStaffSelection();
    }

    if (currentStep === STAFFING_POSITION_STEPS.APPAREL_SELECTION) {
      return handleValidateApparelSelection();
    }

    if (currentStep === STAFFING_POSITION_STEPS.INSTRUCTIONS) {
      return handleValidateInstructionSelection();
    }
  };

  return {
    handleValidateStaffingPosition,
  };
}
