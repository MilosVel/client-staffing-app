import { useFormContext } from 'react-hook-form';

import { WithGoogleProvider } from '@/components/hoc/with-google-provider';
import { ContentLayout } from '@/components/layouts';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import type { Schedules } from '@/features/staffing-request/schema';
import { useDisclosure } from '@/hooks';
import { StaffingRequestLocationForm } from '@/shared/components/staffing-request/event-site/add-location-form';
import { LocationPlaceholder } from '@/shared/components/staffing-request/event-site/location-placeholder';
import { OnsiteContactSelector } from '@/shared/components/staffing-request/event-site/onsite-contact-selector';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';

export function StaffingRequestEventSiteRoute() {
  const { toggle: toggleIsAddressOpen, isOpen: isAddressOpen } =
    useDisclosure();

  const {
    formState: { errors },
    watch,
  } = useFormContext<
    Schedules & {
      location_details: google.maps.places.Place | null;
    }
  >();

  const selectedAddress = watch('location_details.formattedAddress') ?? '';

  const locationErrorMessage =
    typeof errors.location === 'undefined' ? '' : 'Location is required';

  return (
    <WithGoogleProvider>
      <ContentLayout>
        <h2 className="my-3">Event site</h2>

        <StaffingRequestCard>
          <LocationPlaceholder
            onPlaceholderClick={toggleIsAddressOpen}
            selectedAddress={selectedAddress}
            errorMessage={locationErrorMessage}
          />
          <OnsiteContactSelector />
        </StaffingRequestCard>

        <CommonDialog
          title="Street address"
          isOpen={isAddressOpen}
          onOpenChange={toggleIsAddressOpen}
          content={
            <StaffingRequestLocationForm onSuccess={toggleIsAddressOpen} />
          }
          className="max-w-2xl"
          disableOutsideClick
        />
      </ContentLayout>
    </WithGoogleProvider>
  );
}
