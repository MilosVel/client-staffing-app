import { AdvancedMarker, Map } from '@vis.gl/react-google-maps';

import { MIAMI_BOUNDS } from '@/features/staffing-request/config';
import { getAddressGeometry } from '@/shared/utils/staffing-request/get-address-geometry';
import MapHandler from '@/shared/utils/staffing-request/map-handler';
import { useThemeData } from '@/store';

export function AddressMap({
  selectedLocation,
  mapId,
}: {
  selectedLocation: google.maps.places.Place | null;
  mapId: string;
}) {
  const { theme } = useThemeData();

  const { lat, lng } = getAddressGeometry(selectedLocation?.location);

  const position = {
    lat: lat || MIAMI_BOUNDS.lat,
    lng: lng || MIAMI_BOUNDS.lng,
  };
  return (
    <div className="h-[275px] rounded-md overflow-hidden [transform:translateZ(0)]">
      <Map
        defaultZoom={11}
        defaultCenter={MIAMI_BOUNDS}
        gestureHandling={'none'}
        disableDefaultUI
        mapId={mapId}
        scrollwheel={false}
        disableDoubleClickZoom
        keyboardShortcuts={false}
        colorScheme={theme === 'dark' ? 'DARK' : 'LIGHT'}
      >
        <AdvancedMarker position={position} />
      </Map>
      <MapHandler location={selectedLocation} />
    </div>
  );
}
