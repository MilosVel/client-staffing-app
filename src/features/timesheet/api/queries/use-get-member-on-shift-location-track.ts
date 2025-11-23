import { useQuery } from '@tanstack/react-query';

import { shiftsApi } from '@/api/clients/shifts-api';
import { timesheetQueryKeys } from '@/features/timesheet/api/queries/timesheet-query-keys';

function getMemberOnshiftLocationTrack({
  member_id,
  shift_id,
}: {
  member_id: number;
  shift_id: number;
}) {
  return shiftsApi.getMemberOnShiftLocationTrack({
    member_id,
    shift_id,
  });
}

export function useGetMemberOnShiftLocationTrack({
  member_id,
  shift_id,
}: {
  member_id: number;
  shift_id: number;
}) {
  return useQuery({
    queryKey: timesheetQueryKeys.memberLocationTrack(
      JSON.stringify({
        member_id,
        shift_id,
      }),
    ),
    queryFn: () =>
      getMemberOnshiftLocationTrack({
        member_id,
        shift_id,
      }),
    enabled: !!member_id && !!shift_id,
  });
}
