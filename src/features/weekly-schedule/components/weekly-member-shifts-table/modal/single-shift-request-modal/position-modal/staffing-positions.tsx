import { useState } from 'react';
import { useFormContext } from 'react-hook-form';

import type { IWeeklyPosition } from '@/api/clients/dto/shifts-dto';
import { Button } from '@/components/ui/button';
import { STAFFING_POSITION_STEPS } from '@/features/staffing-request/config';
import { useValidateStaffingPosition } from '@/features/staffing-request/hooks';
import type { Schedules } from '@/features/staffing-request/schema';
import { ApparelSelection } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/position-modal/apparel-selection';
import { Instructions } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/position-modal/instructions';
import { StaffAndPositions } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/position-modal/staff-and-positions';
import type {
  SingleShiftSchedule,
  SingleShiftStaffingPosition,
} from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-schema';

type StaffingPositionsProps = {
  currentPosition: SingleShiftStaffingPosition;
  handleSetCurrentPosition: React.Dispatch<
    React.SetStateAction<SingleShiftStaffingPosition>
  >;
  handleClosePositionModal: VoidFunction;
  isEditing: boolean;
  positionFields: SingleShiftStaffingPosition[];
  positionsList: IWeeklyPosition[];
  handleAddPosition: (position: SingleShiftStaffingPosition) => void;
  handleUpdatePosition: (
    positionIndex: number,
    position: SingleShiftStaffingPosition,
  ) => void;
  scheduleIndex: number;
  originalPositionIndex?: number;
  schedule: SingleShiftSchedule;
};

export function SingleShiftStaffingPositions({
  currentPosition,
  handleSetCurrentPosition,
  handleClosePositionModal,
  positionFields,
  isEditing,
  positionsList,
  handleUpdatePosition,
  handleAddPosition,
  scheduleIndex,
  originalPositionIndex,
  schedule,
}: StaffingPositionsProps) {
  const [currentStep, setCurrentStep] = useState(
    STAFFING_POSITION_STEPS.STAFF_AND_POSITIONS,
  );

  const [isPredefinedApparelVisible, setIsPredefinedApparelVisible] = useState(
    () => {
      if (isEditing) {
        const hasApparelDescription = Boolean(
          currentPosition.apparel_description?.trim(),
        );
        return hasApparelDescription ? false : true;
      }

      return false;
    },
  );

  const { clearErrors, setError } = useFormContext<Schedules>();

  const selectedPositionIds = new Set(
    positionFields.map((position) => position.position_id) || [],
  );

  const positionIndex =
    isEditing && originalPositionIndex !== undefined
      ? originalPositionIndex
      : positionFields.length;

  const { handleValidateStaffingPosition } = useValidateStaffingPosition({
    currentPosition,
    setError,
    positionFields,
    positionIndex,
    scheduleIndex,
    currentStep,
    isPredefinedApparelVisible,
  });

  const handleSavePosition = () => {
    if (isEditing) {
      handleUpdatePosition(positionIndex, currentPosition);
    } else {
      handleAddPosition(currentPosition);
    }

    handleClosePositionModal();
  };

  const handleValidateNextStep = () => {
    const isStaffingPositionValid = handleValidateStaffingPosition();

    if (!isStaffingPositionValid) return;

    if (currentStep === STAFFING_POSITION_STEPS.INSTRUCTIONS) {
      return handleSavePosition();
    }

    clearErrors();
    setCurrentStep((prev) => prev + 1);
  };

  const handleGoToPreviousStep = () => {
    setCurrentStep((prev) => prev - 1);
  };

  return (
    <div className="flex min-h-[35vh] flex-col gap-y-4">
      {currentStep === STAFFING_POSITION_STEPS.STAFF_AND_POSITIONS && (
        <StaffAndPositions
          isEditing={isEditing}
          currentPosition={currentPosition}
          positionIndex={positionIndex}
          scheduleIndex={scheduleIndex}
          positionsList={positionsList}
          handleSetCurrentPosition={handleSetCurrentPosition}
          selectedPositionIds={selectedPositionIds}
          schedule={schedule}
        />
      )}
      {currentStep === STAFFING_POSITION_STEPS.APPAREL_SELECTION && (
        <ApparelSelection
          handleSetCurrentPosition={handleSetCurrentPosition}
          currentPosition={currentPosition}
          scheduleIndex={scheduleIndex}
          positionIndex={positionIndex}
          isPredefinedApparelVisible={isPredefinedApparelVisible}
          setIsPredefinedApparelVisible={setIsPredefinedApparelVisible}
        />
      )}
      {currentStep === STAFFING_POSITION_STEPS.INSTRUCTIONS && (
        <Instructions
          handleSetCurrentPosition={handleSetCurrentPosition}
          currentPosition={currentPosition}
          scheduleIndex={scheduleIndex}
          positionIndex={positionIndex}
        />
      )}

      <div className="flex items-center justify-end gap-x-3">
        {currentStep > STAFFING_POSITION_STEPS.STAFF_AND_POSITIONS && (
          <Button
            onClick={handleGoToPreviousStep}
            type="button"
            variant="outline"
          >
            Back
          </Button>
        )}

        <Button onClick={handleValidateNextStep} type="button">
          Save
        </Button>
      </div>
    </div>
  );
}
