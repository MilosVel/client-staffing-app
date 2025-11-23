import { useFormContext } from 'react-hook-form';

import { InfoAlert } from '@/components/ui/alert/info-alert';
import { Textarea } from '@/components/ui/form';
import type {
  OpenShiftSchedules,
  OpenShiftStaffingPosition,
} from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-schema';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';

type OpenShiftInstructionsProps = {
  handleSetCurrentPosition: React.Dispatch<
    React.SetStateAction<OpenShiftStaffingPosition>
  >;
  currentPosition: OpenShiftStaffingPosition;
  positionIndex: number;
  scheduleIndex: number;
};

export function OpenShiftInstructions({
  handleSetCurrentPosition,
  currentPosition,
  positionIndex,
  scheduleIndex,
}: OpenShiftInstructionsProps) {
  const {
    clearErrors,
    formState: { errors },
  } = useFormContext<OpenShiftSchedules>();

  const currentPositionErrors =
    errors.schedules?.[scheduleIndex]?.staffing_positions?.[positionIndex];

  return (
    <StaffingRequestCard>
      <p className="font-lexend">Instructions</p>

      <div className="my-4 flex flex-col gap-y-4">
        <Textarea
          error={currentPositionErrors?.instructions}
          label="What is expected from employee"
          customContent={
            <InfoAlert
              content={`Each employee is expected to carry out their assigned role with professionalism, efficiency, and attention to detail.`}
            />
          }
          placeholder="Enter description"
          className="min-h-[90px]"
          value={currentPosition.instructions}
          onChange={(event) => {
            if (event.target.value) {
              clearErrors(
                `schedules.${scheduleIndex}.staffing_positions.${positionIndex}.instructions`,
              );
            }

            handleSetCurrentPosition((prev) => ({
              ...prev,
              instructions: event.target.value,
            }));
          }}
        />

        <Textarea
          error={currentPositionErrors?.requisites}
          label="What to bring"
          placeholder="Enter description"
          customContent={
            <InfoAlert
              content={`Items, tools, and personal equipment required to perform the job.`}
            />
          }
          className="min-h-[90px]"
          value={currentPosition.requisites}
          onChange={(event) => {
            if (event.target.value) {
              clearErrors(
                `schedules.${scheduleIndex}.staffing_positions.${positionIndex}.requisites`,
              );
            }

            handleSetCurrentPosition((prev) => ({
              ...prev,
              requisites: event.target.value,
            }));
          }}
        />
      </div>
    </StaffingRequestCard>
  );
}
