import { useMap } from '@vis.gl/react-google-maps';
import React, { useEffect } from 'react';

type MapHandlerProps = {
  location: google.maps.places.Place | null;
};

const MapHandler = ({ location }: MapHandlerProps) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !location) return;
    if (location.viewport) map.fitBounds(location.viewport);
  }, [map, location]);

  return null;
};

export default React.memo(MapHandler);
