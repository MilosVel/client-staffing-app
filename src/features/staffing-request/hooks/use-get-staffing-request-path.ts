import { useLocation } from 'react-router';

import type { StaffingRequestActiveStep } from '@/store/';

export function useGetStaffingRequestPath() {
  const { pathname } = useLocation();

  const activePath = pathname.substring(
    pathname.lastIndexOf('/') + 1,
  ) as StaffingRequestActiveStep;

  const parentPath = pathname?.split('/')?.[1];

  return { activePath, parentPath };
}
