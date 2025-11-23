import { useState } from 'react';
import { useFormContext } from 'react-hook-form';

import type { IPosition } from '@/api/clients/dto/base-dto';
import { Button } from '@/components/ui/button';
import { useValidateStaffingPosition } from '@/features/staffing-request/hooks';
import type { Schedules } from '@/features/staffing-request/schema';
import { OPEN_SHIFT_POSITION_STEPS } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-config';
import type {
  OpenShiftSchedule,
  OpenShiftStaffingPosition,
} from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-schema';
import { OpenShiftApparelSelection } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/position-modal/apparel-selection';
import { OpenShiftInstructions } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/position-modal/instructions';
import { OpenShiftStaffAndPositions } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/position-modal/staff-and-positions';

type OpenShiftStaffingPositionsProps = {
  currentPosition: OpenShiftStaffingPosition;
  handleSetCurrentPosition: React.Dispatch<
    React.SetStateAction<OpenShiftStaffingPosition>
  >;
  handleClosePositionModal: VoidFunction;
  isEditing: boolean;
  positionFields: OpenShiftStaffingPosition[];
  positionsList: IPosition[];
  handleAddPosition: (position: OpenShiftStaffingPosition) => void;
  handleUpdatePosition: (
    positionIndex: number,
    position: OpenShiftStaffingPosition,
  ) => void;
  scheduleIndex: number;
  originalPositionIndex?: number;
  schedule: OpenShiftSchedule;
};

export function OpenShiftStaffingPositions({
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
}: OpenShiftStaffingPositionsProps) {
  const [currentStep, setCurrentStep] = useState(
    OPEN_SHIFT_POSITION_STEPS.STAFF_AND_POSITIONS,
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

    if (currentStep === OPEN_SHIFT_POSITION_STEPS.INSTRUCTIONS) {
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
      {currentStep === OPEN_SHIFT_POSITION_STEPS.STAFF_AND_POSITIONS && (
        <OpenShiftStaffAndPositions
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
      {currentStep === OPEN_SHIFT_POSITION_STEPS.APPAREL_SELECTION && (
        <OpenShiftApparelSelection
          handleSetCurrentPosition={handleSetCurrentPosition}
          currentPosition={currentPosition}
          scheduleIndex={scheduleIndex}
          positionIndex={positionIndex}
          isPredefinedApparelVisible={isPredefinedApparelVisible}
          setIsPredefinedApparelVisible={setIsPredefinedApparelVisible}
        />
      )}
      {currentStep === OPEN_SHIFT_POSITION_STEPS.INSTRUCTIONS && (
        <OpenShiftInstructions
          handleSetCurrentPosition={handleSetCurrentPosition}
          currentPosition={currentPosition}
          scheduleIndex={scheduleIndex}
          positionIndex={positionIndex}
        />
      )}

      <div className="flex items-center justify-end gap-x-3">
        {currentStep > OPEN_SHIFT_POSITION_STEPS.STAFF_AND_POSITIONS && (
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
