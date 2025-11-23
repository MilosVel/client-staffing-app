import { useEffect } from 'react';

import { AppProvider } from '@/app/app-provider';
import { AppRouter } from '@/app/routes/router';
import { useSessionCleanup } from '@/hooks';
import { useThemeData } from '@/store';
import { handleApplyThemePreference } from '@/utils/theme';

export function App() {
  const { theme } = useThemeData();

  useEffect(() => {
    handleApplyThemePreference(theme);
  }, [theme]);

  useSessionCleanup();

  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
