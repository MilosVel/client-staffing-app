import { getTimezoneOffset } from 'date-fns-tz';
import { useState } from 'react';
import { useFormContext } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { RadioGroupComponent, Textarea } from '@/components/ui/form';
import type { Schedules } from '@/features/staffing-request/schema';
import { useAutocomplete, useDisclosure } from '@/hooks';
import { useValidateAddress } from '@/shared/api/mutations';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { useGetTimezoneFromCoordinates } from '@/shared/api/queries/use-get-timezone-from-coordinates';
import { AddressAutocomplete } from '@/shared/components/staffing-request/event-site/address-autocomplete';
import { AddressMap } from '@/shared/components/staffing-request/event-site/address-map';
import { IncompleteAddress } from '@/shared/components/staffing-request/event-site/incomplete-address';
import { LocationInstructions } from '@/shared/components/staffing-request/event-site/location-instructions';
import { StaffingChoices } from '@/shared/components/staffing-request/event-site/staffing-choices';
import { TimezoneMismatch } from '@/shared/components/staffing-request/event-site/timezone-mismatch';
import {
  IS_ADDRESSS_VALIDATION_ENABLED,
  PARKING_TYPE,
  SHIFT_LOCATION_TYPE,
} from '@/shared/constants';
import { getAddressDetails, getAddressGeometry } from '@/shared/utils';
import { CURRENT_TIME_ZONE } from '@/utils/format-date';

type StaffingRequestLocationFormProps = {
  onSuccess: VoidFunction;
};

export function StaffingRequestLocationForm({
  onSuccess,
}: StaffingRequestLocationFormProps) {
  const [selectedLocation, setSelectedLocation] =
    useState<google.maps.places.Place | null>(null);

  const [selectedChoice, setSelectedChoice] = useState<{
    address: string;
    instructions: string[];
  }>({
    address: '',
    instructions: [],
  });

  const { data: outletDetails } = useGetCurrentOutletDetails();

  const {
    formState: { errors },
    watch,
    setValue,
    register,
    control,
    trigger,
  } = useFormContext<
    Schedules & {
      location_details: google.maps.places.Place | null;
    }
  >();

  const incompleteAddressModalActions = useDisclosure();
  const instructionsModalActions = useDisclosure();
  const addressMissmatchModalActions = useDisclosure();

  const {
    mutate,
    data: addressValidationResult,
    isPending: isValidatingAddress,
  } = useValidateAddress();

  const locationDetails = watch('location_details');
  const enteredAddress = watch('location.street');
  const enteredInstruction = watch('location.location_instructions');

  const { isGeocoding } = useAutocomplete({
    onLocationSelect: setSelectedLocation,
    geocodingInput:
      selectedChoice.address || locationDetails?.formattedAddress || '',
  });

  const { lat, lng } = getAddressGeometry(selectedLocation?.location);

  const { data: timezoneFromCoordinates } = useGetTimezoneFromCoordinates({
    latitude: lat,
    longitude: lng,
  });

  const handleValidateAddress = async () => {
    const isValidForm = await trigger(['location']);

    if (!isValidForm) return;

    const outletTimezoneOffset = getTimezoneOffset(
      outletDetails?.timezone as string,
      new Date(),
    );

    const selectedAddressTimezoneOffset = getTimezoneOffset(
      timezoneFromCoordinates as string,
      new Date(),
    );

    if (outletTimezoneOffset !== selectedAddressTimezoneOffset) {
      return addressMissmatchModalActions.open();
    }

    if (!IS_ADDRESSS_VALIDATION_ENABLED) {
      setValue('location_details', selectedLocation);
      setValue(
        'location.timezone',
        timezoneFromCoordinates || CURRENT_TIME_ZONE,
      );
      onSuccess();

      return;
    }

    const addressDetails = getAddressDetails(
      selectedLocation?.addressComponents || [],
    );

    mutate(
      {
        address: selectedLocation?.formattedAddress || '',
        region_code: addressDetails.country,
        locality: addressDetails.locality,
      },
      {
        onSuccess: (data) => {
          if (!data.address_complete) {
            return incompleteAddressModalActions.open();
          }
          setValue('location_details', selectedLocation);
          setValue(
            'location.timezone',
            timezoneFromCoordinates || CURRENT_TIME_ZONE,
          );
          onSuccess();
        },
      },
    );
  };

  const handleLocationSelect = (place: google.maps.places.Place | null) => {
    setSelectedLocation(place);
    setValue('location.street', place?.formattedAddress as string, {
      shouldValidate: true,
    });
  };

  const handleInstructionSelect = (instruction: string) => {
    setValue('location.location_instructions', instruction, {
      shouldValidate: true,
    });
    instructionsModalActions.close();
  };

  return (
    <>
      <div className="my-4 flex flex-col space-y-6">
        <AddressAutocomplete
          placeholder={
            isGeocoding ? 'Geocoding address...' : 'Enter shfit location'
          }
          onLocationSelect={handleLocationSelect}
          error={errors.location?.street}
          registration={register('location.street')}
          customList={
            !enteredAddress ? (
              <StaffingChoices
                onStaffingChoiceClick={(choice) => {
                  setSelectedChoice({
                    address: choice.formattedAddress,
                    instructions: choice.instructions,
                  });
                  setValue('location.street', choice.formattedAddress, {
                    shouldValidate: true,
                  });
                }}
              />
            ) : null
          }
        />
        <AddressMap
          selectedLocation={selectedLocation}
          mapId="shift-location"
        />
        <RadioGroupComponent
          control={control}
          name="location.parking_type"
          options={PARKING_TYPE}
          error={errors.location?.parking_type}
          label="Parking type"
        />
        <RadioGroupComponent
          control={control}
          name="location.shift_location_type"
          options={SHIFT_LOCATION_TYPE}
          error={errors.location?.shift_location_type}
          label="Shift location type"
        />
        <div className="relative">
          <div className="mt-4 mb-2">
            <p className="font-lexend">Location instructions</p>
            {selectedChoice.instructions.length > 0 && !enteredInstruction && (
              <Button
                variant="link"
                className="px-0 h-auto py-1"
                onClick={instructionsModalActions.open}
              >
                Choose from previous instructions
              </Button>
            )}
          </div>
          <Textarea
            registration={register('location.location_instructions')}
            error={errors.location?.location_instructions}
            placeholder="Enter location instructions"
            className="min-h-[90px]"
            customLabel
          />
        </div>
        <Button
          type="button"
          isLoading={isValidatingAddress}
          disabled={isValidatingAddress}
          onClick={handleValidateAddress}
          className="ml-auto w-fit"
        >
          Save
        </Button>
      </div>

      <ConfirmationDialog
        title="Timezone mismatch"
        isOpen={addressMissmatchModalActions.isOpen}
        onOpenChange={addressMissmatchModalActions.toggle}
        body={<TimezoneMismatch />}
        className="max-w-sm rounded-sm"
        lightBackdrop
        isCancelButtonVisible={false}
        confirmButton={
          <Button onClick={addressMissmatchModalActions.close}>
            I understand
          </Button>
        }
      />

      <CommonDialog
        title="Address is incomplete"
        closeButtonText="I understand"
        isOpen={incompleteAddressModalActions.isOpen}
        onOpenChange={incompleteAddressModalActions.toggle}
        content={
          <IncompleteAddress
            addressMissingParts={
              addressValidationResult?.missing_component_types ?? []
            }
            enteredAddress={selectedLocation?.formattedAddress || ''}
          />
        }
        className="max-w-sm rounded-sm"
        lightBackdrop
        disableOutsideClick
      />
      <CommonDialog
        title="Location Instructions"
        closeButtonText="Close"
        isOpen={instructionsModalActions.isOpen}
        onOpenChange={instructionsModalActions.toggle}
        content={
          <LocationInstructions
            instructions={selectedChoice.instructions}
            onLocationInstructionClick={handleInstructionSelect}
          />
        }
        className="max-w-lg rounded-sm"
        lightBackdrop
      />
    </>
  );
}
