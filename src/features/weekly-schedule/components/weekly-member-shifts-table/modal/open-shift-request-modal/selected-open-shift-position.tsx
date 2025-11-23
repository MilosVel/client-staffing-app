import { PencilIcon, Trash } from 'lucide-react';
import { type FieldArrayWithId } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';
import { useGetApparels } from '@/features/staffing-request/api/queries';
import type { OpenShiftSchedule } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-schema';
import { useDisclosure } from '@/hooks';
import { ChargeDetails } from '@/shared/components/staffing-request/charges-details';
import { CurrentChargeDetails } from '@/shared/components/staffing-request/current-charge-details';
import { getCustomApparelSelection } from '@/shared/utils';

type SelectedOpenShiftPositionProps = {
  position: FieldArrayWithId<
    { schedules: OpenShiftSchedule[] },
    `schedules.${number}.staffing_positions`,
    'id'
  >;
  handleEditPositionModal: (
    position: FieldArrayWithId<
      { schedules: OpenShiftSchedule[] },
      `schedules.${number}.staffing_positions`,
      'id'
    >,
  ) => VoidFunction;
  handleRemovePosition: (positionIndex: number) => VoidFunction;
  positionIndex: number;
  isEditPositionDisabled: boolean;
};

export function SelectedOpenShiftPosition({
  position,
  positionIndex,
  handleEditPositionModal,
  handleRemovePosition,
  isEditPositionDisabled,
}: SelectedOpenShiftPositionProps) {
  const {
    isOpen: isDeletePositionModalOpen,
    toggle: toggleDeletePositionModal,
  } = useDisclosure();

  const { data: apparels = [] } = useGetApparels();

  const selectedApparelIdsSet = new Set(
    [
      position.apparel_upper_id ? +position.apparel_upper_id : 0,
      position.apparel_lower_id ? +position.apparel_lower_id : 0,
      position.apparel_footwear_id ? +position.apparel_footwear_id : 0,
    ].filter((id) => id > 0),
  );

  const customApparelSelection = getCustomApparelSelection(
    selectedApparelIdsSet,
    apparels,
  );

  return (
    <div className="my-3 flex items-center justify-between rounded-md border p-4">
      <button
        className="mr-4 inline h-auto items-center p-0 text-left hover:bg-transparent md:mr-0 cursor-pointer"
        onClick={handleEditPositionModal(position)}
        type="button"
        disabled={isEditPositionDisabled}
      >
        <div className="flex flex-col gap-y-2">
          <div className="flex items-center gap-x-1 text-base">
            <span className="font-lexend">{position.position_name}</span>
            <PencilIcon strokeWidth={1.5} className="size-4" />
          </div>

          {position.openShiftProcessedChargeData?.currentHourlyRate && (
            <CurrentChargeDetails
              currentCharge={
                position.openShiftProcessedChargeData.currentHourlyRate
              }
              isTitleVisible={
                !!position.openShiftProcessedChargeData?.descriptions
              }
            />
          )}
          {!!position.openShiftProcessedChargeData?.descriptions?.length && (
            <ChargeDetails chargeData={position.openShiftProcessedChargeData} />
          )}

          <p>
            <span className="font-lexend">What to wear: </span>
            {position.apparel_description?.trim() ? (
              position.apparel_description
            ) : (
              <>
                {position.apparel_name}{' '}
                {position.apparel_name === 'Custom' &&
                  `(${customApparelSelection.join(', ')})`}
              </>
            )}
          </p>
          <p>
            <span className="font-lexend">
              What is expected from employee:{' '}
            </span>
            {position.instructions}
          </p>
          <p>
            <span className="font-lexend">What to bring: </span>
            {position.requisites}
          </p>
        </div>
      </button>

      <ConfirmationDialog
        isOpen={isDeletePositionModalOpen}
        onOpenChange={toggleDeletePositionModal}
        icon="danger"
        title="Delete position from schedule"
        body={`Are you sure you want to delete ${position?.position_name} position from your staffing schedule?`}
        triggerButton={
          <Button variant="ghost" type="button" className="px-2">
            <Trash className="size-5" strokeWidth={1.5} />
          </Button>
        }
        confirmButton={
          <Button
            type="button"
            variant="destructive"
            onClick={handleRemovePosition(positionIndex)}
          >
            Delete position
          </Button>
        }
        lightBackdrop
      />
    </div>
  );
}
