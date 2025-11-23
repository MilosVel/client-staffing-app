export function getAddressGeometry(
  location:
    | google.maps.LatLng
    | { lat: number; lng: number }
    | null
    | undefined,
) {
  if (!location) {
    return {
      lat: 0,
      lng: 0,
    };
  }

  if (
    typeof location.lat === 'function' &&
    typeof location.lng === 'function'
  ) {
    return {
      lat: location.lat(),
      lng: location.lng(),
    };
  }

  return {
    lat: (location as { lat: number; lng: number }).lat,
    lng: (location as { lat: number; lng: number }).lng,
  };
}
