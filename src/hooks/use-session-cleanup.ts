import { useEffect } from 'react';

import { sessionStorageUtils } from '@/utils/session-storage';

const SESSION_ACTIVE_KEY = '__session_active__';

export const useSessionCleanup = () => {
  useEffect(() => {
    const navEntry = performance.getEntriesByType('navigation')[0] as
      | PerformanceNavigationTiming
      | undefined;

    const isReload = navEntry?.type === 'reload';
    const wasSessionActive = sessionStorage.getItem(SESSION_ACTIVE_KEY);

    if (!isReload && wasSessionActive) {
      sessionStorageUtils.clear();
    }

    sessionStorage.setItem(SESSION_ACTIVE_KEY, 'true');
  }, []);
};
