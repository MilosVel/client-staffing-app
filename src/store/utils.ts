import { clearAuthStore } from '@/store/auth/auth-store';
import { clearPermissionsStore } from '@/store/permissions/permissions-store';
import { clearStaffingRequestStore } from '@/store/staffing-request/staffing-request-store';
import { clearTokenStore } from '@/store/token/token-store';
import { clearWeeklyScheduleStore } from '@/store/weekly-schedule/weekly-schedule-store';
import { sessionStorageUtils } from '@/utils/session-storage';

export function clearStore() {
  clearAuthStore();
  clearTokenStore();
  clearPermissionsStore();
  clearStaffingRequestStore();
  clearWeeklyScheduleStore();
  sessionStorageUtils.clear();
}
