import { AdvancedMarker, Map } from '@vis.gl/react-google-maps';
import { Play } from 'lucide-react';

import type { IMemberOnShift } from '@/api/clients/dto/timesheet-dto';
import { Avatar } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetMemberOnShiftLocationTrack } from '@/features/timesheet/api/queries';
import { Circle } from '@/features/timesheet/components/daily-shift-timeline-table/details/components/circle';
import { Polyline } from '@/features/timesheet/components/daily-shift-timeline-table/details/components/polyline';
import { DEFAULT_GEOFENCE_RADIUS } from '@/features/timesheet/config';
import { useThemeData } from '@/store';

type DailyShiftMemberDetailsProps = {
  memberDetails: IMemberOnShift;
};

export const MapUserMovements = ({
  memberDetails,
}: DailyShiftMemberDetailsProps) => {
  const { theme } = useThemeData();

  const { data: memberLocationTrack, isLoading } =
    useGetMemberOnShiftLocationTrack({
      member_id: memberDetails.id,
      shift_id: memberDetails.shift_id,
    });

  if (isLoading || !memberLocationTrack) {
    return <Skeleton className="h-[420px]" />;
  }

  const center = {
    lat: memberLocationTrack.shift_location_latitude,
    lng: memberLocationTrack.shift_location_longitude,
  };

  const locationTrack = memberLocationTrack.locations.map((location) => ({
    lat: location.latitude,
    lng: location.longitude,
  }));

  const entryLocation = locationTrack[0];
  const lastLocation = locationTrack[locationTrack.length - 1];

  const memberFullName = `${memberDetails?.first_name} ${memberDetails?.middle_name || ''} ${memberDetails?.last_name}`;

  return (
    <div className="h-[420px] overflow-hidden rounded-md">
      <Map
        mapId={'user-movement'}
        defaultCenter={center}
        defaultZoom={17}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        colorScheme={theme === 'dark' ? 'DARK' : 'LIGHT'}
      >
        <Polyline strokeWeight={1} strokeColor="blue" path={locationTrack} />
        <Circle
          radius={
            memberLocationTrack.shift_geofence_radius || DEFAULT_GEOFENCE_RADIUS
          }
          center={center}
          strokeColor={'hsl(var(--map-stroke))'}
          strokeOpacity={1}
          strokeWeight={3}
          fillColor={'hsl(var(--map-fill))'}
          fillOpacity={0.3}
          editable={false}
        />
        <AdvancedMarker
          position={entryLocation}
          title={`${memberFullName}'s Entry`}
        >
          <Play />
        </AdvancedMarker>

        <AdvancedMarker position={lastLocation} title={`${memberFullName}`}>
          <Avatar photo={memberDetails.photo_url} className="rounded-full" />
        </AdvancedMarker>
      </Map>
    </div>
  );
};
