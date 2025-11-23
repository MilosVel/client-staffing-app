type AddressComponentType =
  | 'administrative_area_level_1'
  | 'administrative_area_level_2'
  | 'country'
  | 'locality'
  | 'political'
  | 'postal_code'
  | 'route'
  | 'street_number'
  | 'sublocality_level_1';

export function getAddressDetails(
  addressComponents: google.maps.places.AddressComponent[],
) {
  return addressComponents.reduce(
    (acc, component) => {
      return component.types.reduce((innerAcc, type) => {
        if (component.shortText) {
          innerAcc[type as AddressComponentType] = component.shortText;
        }
        return innerAcc;
      }, acc);
    },
    {} as Record<AddressComponentType, string>,
  );
}
