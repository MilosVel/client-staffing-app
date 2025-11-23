import { useFormContext } from 'react-hook-form';

import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import type { SingleShiftSchema } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/single-shift-request-modal/single-shift-schema';
import { StaffingRequestLocationForm } from '@/shared/components/staffing-request/event-site/add-location-form';
import { LocationPlaceholder } from '@/shared/components/staffing-request/event-site/location-placeholder';
import { OnsiteContactSelector } from '@/shared/components/staffing-request/event-site/onsite-contact-selector';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';

type EventSiteStepProps = {
  isAddressOpen: boolean;
  toggleIsAddressOpen: VoidFunction;
};

export function EventSiteStep({
  isAddressOpen,
  toggleIsAddressOpen,
}: EventSiteStepProps) {
  const methods = useFormContext<SingleShiftSchema>();

  return (
    <>
      <StaffingRequestCard>
        <LocationPlaceholder
          onPlaceholderClick={toggleIsAddressOpen}
          selectedAddress={
            methods.getValues('location_details.formattedAddress') || ''
          }
          errorMessage={
            typeof methods.formState.errors.location === 'undefined'
              ? ''
              : 'Location is required'
          }
        />
        <OnsiteContactSelector />
      </StaffingRequestCard>
      <CommonDialog
        title="Street address"
        disableOutsideClick
        isOpen={isAddressOpen}
        onOpenChange={toggleIsAddressOpen}
        content={
          <StaffingRequestLocationForm onSuccess={toggleIsAddressOpen} />
        }
        lightBackdrop
        className="max-w-2xl"
      />
    </>
  );
}
