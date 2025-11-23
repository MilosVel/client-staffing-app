import { useState } from 'react';
import { useFormContext } from 'react-hook-form';

import type { IApparelStyles } from '@/api/clients/dto/shifts-dto';
import { InfoAlert } from '@/components/ui/alert/info-alert';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Textarea } from '@/components/ui/form';
import { ErrorMessage } from '@/components/ui/form/error-message';
import { Spinner } from '@/components/ui/spinner';
import {
  useGetApparelStyles,
  useGetApparels,
} from '@/features/staffing-request/api/queries';
import type { Schedules } from '@/features/staffing-request/schema';
import { CustomApperalSelection } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/position-modal/custom-apperal-selection';
import type { SingleShiftStaffingPosition } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-schema';
import { useDisclosure } from '@/hooks';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';
import { getCustomApparelSelection } from '@/shared/utils';
import { cn } from '@/utils/theme';

type ApparelSelectionProps = {
  handleSetCurrentPosition: React.Dispatch<
    React.SetStateAction<SingleShiftStaffingPosition>
  >;
  currentPosition: SingleShiftStaffingPosition;
  positionIndex: number;
  scheduleIndex: number;
  isPredefinedApparelVisible: boolean;
  setIsPredefinedApparelVisible: React.Dispatch<React.SetStateAction<boolean>>;
};

export function ApparelSelection({
  handleSetCurrentPosition,
  currentPosition,
  scheduleIndex,
  positionIndex,
  isPredefinedApparelVisible,
  setIsPredefinedApparelVisible,
}: ApparelSelectionProps) {
  const [selectedApparelName, setSelectedApparelName] = useState(
    () => currentPosition.apparel_name,
  );

  const [originalTemplateDescription] = useState(
    () => currentPosition.apparel_description || '',
  );
  const [originalApparelName] = useState(
    () => currentPosition.apparel_name || '',
  );
  const [originalApparelIds] = useState(() => ({
    apparel_footwear_id: currentPosition.apparel_footwear_id || '',
    apparel_upper_id: currentPosition.apparel_upper_id || '',
    apparel_lower_id: currentPosition.apparel_lower_id || '',
    apparel_style_id: currentPosition.apparel_style_id || '',
  }));

  const {
    clearErrors,
    formState: { errors },
  } = useFormContext<Schedules>();

  const { toggle: toggleCustomChoiceModal, isOpen: isCustomChoiceModalOpen } =
    useDisclosure();

  const { data: apparelStyles = [], isLoading: isLoadingApparelStyles } =
    useGetApparelStyles();

  const { data: apparels = [] } = useGetApparels();

  const handleOpenChangeCustomApparelModal = () => {
    clearErrors();
    toggleCustomChoiceModal();
  };

  const currentPositionErrors =
    errors.schedules?.[scheduleIndex]?.staffing_positions?.[positionIndex];

  const errorMessage =
    currentPosition.apparel_name === 'Custom'
      ? 'Please select custom what to wear styles'
      : 'Please select what employee should wear';

  const handleSelectApparel = (apparel: IApparelStyles) => () => {
    clearErrors();
    setSelectedApparelName(apparel.name);
    handleSetCurrentPosition((prev) => ({
      ...prev,
      apparel_footwear_id: String(apparel.footwear.id),
      apparel_lower_id: String(apparel.lower.id),
      apparel_style_id: String(apparel.id),
      apparel_upper_id: String(apparel.upper.id),
      apparel_name: apparel.name,
      apparel_description: '',
    }));
  };

  const handleSelectCustomApparel = () => {
    clearErrors();
    setSelectedApparelName('Custom');
    toggleCustomChoiceModal();

    if (currentPosition.apparel_name === 'Custom') return;

    handleSetCurrentPosition((prev) => ({
      ...prev,
      apparel_footwear_id: '',
      apparel_lower_id: '',
      apparel_style_id: '',
      apparel_upper_id: '',
      apparel_name: 'Custom',
      apparel_description: '',
    }));
  };

  const renderedApparelStyles = apparelStyles.map((apparel) => {
    return (
      <button
        key={apparel.id}
        className={cn('cursor-pointer rounded-md border-2 p-4', {
          'border-2 border-primary': apparel.name === selectedApparelName,
        })}
        onClick={handleSelectApparel(apparel)}
      >
        <p className="mb-4 text-left font-lexend">{apparel.name}</p>
      </button>
    );
  });

  const selectedApparelIdsSet = new Set(
    [
      currentPosition.apparel_upper_id ? +currentPosition.apparel_upper_id : 0,
      currentPosition.apparel_lower_id ? +currentPosition.apparel_lower_id : 0,
      currentPosition.apparel_footwear_id
        ? +currentPosition.apparel_footwear_id
        : 0,
    ].filter((id) => id > 0),
  );

  const customApparelSelection = getCustomApparelSelection(
    selectedApparelIdsSet,
    apparels,
  );

  if (isLoadingApparelStyles) {
    return <Spinner fullScreen />;
  }

  return (
    <div>
      <StaffingRequestCard>
        <p className="font-lexend">What to Wear selection</p>
        <InfoAlert
          content={`All employees must adhere to the designated dress code to maintain a professional appearance that reflects the company's brand. Clothing should be clean, free of visible logos. Personal grooming, including hair and nails, must be neat and well-kept.`}
        />

        {isPredefinedApparelVisible ? (
          <div className="mt-2 grid grid-cols-2 gap-x-2 gap-y-4 md:grid-cols-3">
            {renderedApparelStyles}
            <button
              className={cn('cursor-pointer rounded-md border-2 p-4', {
                'border-2 border-primary': selectedApparelName === 'Custom',
              })}
              onClick={handleSelectCustomApparel}
            >
              <p className="mb-4 text-left font-lexend">Custom</p>
              {selectedApparelName === 'Custom' && (
                <div className="flex justify-start gap-x-3 text-left">
                  <span>{customApparelSelection.join(', ')}</span>
                </div>
              )}
            </button>
          </div>
        ) : (
          <>
            <Textarea
              name="apparel_description"
              label="What to wear "
              placeholder="Enter description"
              rows={6}
              value={currentPosition.apparel_description || ''}
              error={currentPositionErrors?.apparel_description}
              onChange={(e) => {
                if (e.target.value.trim()) {
                  clearErrors(
                    `schedules.${scheduleIndex}.staffing_positions.${positionIndex}.apparel_description`,
                  );
                }

                handleSetCurrentPosition((prev) => ({
                  ...prev,
                  apparel_description: e.target.value,
                }));
              }}
            />
          </>
        )}

        <Button
          onClick={() => {
            clearErrors();
            const newIsPredefined = !isPredefinedApparelVisible;
            setIsPredefinedApparelVisible(newIsPredefined);

            setSelectedApparelName(!newIsPredefined ? '' : originalApparelName);
            handleSetCurrentPosition((prev) => ({
              ...prev,
              apparel_description: !newIsPredefined
                ? originalTemplateDescription
                : '',
              apparel_name: !newIsPredefined ? '' : originalApparelName,
              apparel_footwear_id: !newIsPredefined
                ? ''
                : originalApparelIds.apparel_footwear_id,
              apparel_upper_id: !newIsPredefined
                ? ''
                : originalApparelIds.apparel_upper_id,
              apparel_lower_id: !newIsPredefined
                ? ''
                : originalApparelIds.apparel_lower_id,
              apparel_style_id: !newIsPredefined
                ? ''
                : originalApparelIds.apparel_style_id,
            }));
          }}
          variant="link"
          className="px-0 inline-block w-fit"
        >
          {isPredefinedApparelVisible
            ? 'Back to what to wear description'
            : 'Select predefined what to wear'}
        </Button>
      </StaffingRequestCard>

      {currentPositionErrors?.apparel_footwear_id &&
        !isCustomChoiceModalOpen && <ErrorMessage message={errorMessage} />}

      <CommonDialog
        title="Custom what to wear selection"
        lightBackdrop
        disableOutsideClick
        isOpen={isCustomChoiceModalOpen}
        onOpenChange={handleOpenChangeCustomApparelModal}
        content={
          <CustomApperalSelection
            handleCloseCustomChoiceModal={toggleCustomChoiceModal}
            handleSetCurrentPosition={handleSetCurrentPosition}
            currentPosition={currentPosition}
            scheduleIndex={scheduleIndex}
            positionIndex={positionIndex}
          />
        }
      />
    </div>
  );
}
