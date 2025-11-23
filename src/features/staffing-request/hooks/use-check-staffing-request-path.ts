import { useEffect } from 'react';
import { useNavigate } from 'react-router';

import { useGetStaffingRequestPath } from '@/features/staffing-request/hooks/use-get-staffing-request-path';
import { useStaffingRequestData } from '@/store/';

export function useCheckStaffingRequestPath() {
  const navigate = useNavigate();

  const { staffingRequestSteps } = useStaffingRequestData();

  const { activePath, parentPath } = useGetStaffingRequestPath();

  const { completed, active } = staffingRequestSteps;

  useEffect(() => {
    if (activePath !== active && !completed.includes(activePath)) {
      navigate(`../${parentPath}/${active}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activePath]);
}
