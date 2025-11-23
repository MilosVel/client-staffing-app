import { MainHeader } from '@/components/header/main-header';
import { Sidebar } from '@/components/menu/sidebar-menu/sidebar';
import { cn } from '@/utils/theme';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen grow">
      <aside
        className={cn(
          'fixed bottom-0 start-0 z-50 hidden h-full border-e-2 border-border bg-gray-950 dark:bg-sidebar-background xl:block xl:w-28',
        )}
      >
        <Sidebar />
      </aside>
      <main className="flex w-full flex-col xl:ms-[112px] xl:w-[calc(100%-112px)]">
        <div className="sticky top-0 z-40 w-full">
          <MainHeader />
        </div>
        <div className="w-full flex-1 overflow-y-auto">{children}</div>
      </main>
    </div>
  );
}
