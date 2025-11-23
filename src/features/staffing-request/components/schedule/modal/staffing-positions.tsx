import { useState } from 'react';
import { useFormContext } from 'react-hook-form';

import type { IPosition } from '@/api/clients/dto/base-dto';
import { Button } from '@/components/ui/button';
import { ApparelSelection } from '@/features/staffing-request/components/schedule/modal/apparel-selection';
import { Instructions } from '@/features/staffing-request/components/schedule/modal/instructions';
import { StaffAndPositions } from '@/features/staffing-request/components/schedule/modal/staff-and-positions';
import { STAFFING_POSITION_STEPS } from '@/features/staffing-request/config';
import { useValidateStaffingPosition } from '@/features/staffing-request/hooks';
import type {
  Schedule,
  Schedules,
  StaffingPosition,
} from '@/features/staffing-request/schema';

type StaffingPositionsProps = {
  currentPosition: StaffingPosition;
  handleSetCurrentPosition: React.Dispatch<
    React.SetStateAction<StaffingPosition>
  >;
  handleClosePositionModal: VoidFunction;
  isEditing: boolean;
  positionFields: StaffingPosition[];
  positionsList: IPosition[];
  handleAddPosition: (position: StaffingPosition) => void;
  handleUpdatePosition: (
    positionIndex: number,
    position: StaffingPosition,
  ) => void;
  schedule: Schedule;
  scheduleIndex: number;
};

export function StaffingPositions({
  currentPosition,
  handleSetCurrentPosition,
  handleClosePositionModal,
  positionFields,
  isEditing,
  positionsList,
  handleUpdatePosition,
  handleAddPosition,
  schedule,
  scheduleIndex,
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

  const positionIndex = isEditing
    ? positionFields.findIndex(
        (position) => position.position_id === currentPosition.position_id,
      )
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

  const isNumberOfStaffSelected =
    currentPosition.selected_staff_details.length > 0 ||
    +currentPosition.open_shift_staff_number > 0;

  return (
    <div className="flex flex-col gap-y-4">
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

      <div className="flex items-center justify-end gap-x-3 pb-4">
        {currentStep > STAFFING_POSITION_STEPS.STAFF_AND_POSITIONS && (
          <Button
            onClick={handleGoToPreviousStep}
            type="button"
            variant="outline"
          >
            Back
          </Button>
        )}

        <Button
          onClick={handleValidateNextStep}
          type="button"
          disabled={!isNumberOfStaffSelected}
        >
          Save
        </Button>
      </div>
    </div>
  );
}
