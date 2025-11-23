import { useFormContext } from 'react-hook-form';

import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import type { OpenShiftSchema } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/open-shift-request-modal/open-shift-schema';
import { StaffingRequestLocationForm } from '@/shared/components/staffing-request/event-site/add-location-form';
import { LocationPlaceholder } from '@/shared/components/staffing-request/event-site/location-placeholder';
import { OnsiteContactSelector } from '@/shared/components/staffing-request/event-site/onsite-contact-selector';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';

type OpenShiftEventSiteStepProps = {
  isAddressOpen: boolean;
  toggleIsAddressOpen: VoidFunction;
};

export function OpenShiftEventSiteStep({
  isAddressOpen,
  toggleIsAddressOpen,
}: OpenShiftEventSiteStepProps) {
  const methods = useFormContext<OpenShiftSchema>();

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
