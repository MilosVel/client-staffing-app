import { useNavigate } from 'react-router';

import { appRoutes } from '@/app/config/app-routes';
import { SidebarLinks } from '@/components/menu/sidebar-menu/sidebar-links';
import { AppLogo } from '@/components/theme/app-logo';
import { AppLink } from '@/components/ui/link';
import { useGetCurrentClient } from '@/features/auth/api/queries';
import { OutletSection } from '@/features/dashboard/components/outlet-section/outlet-section';

type SidebarMenuProps = {
  handleToggleSidebar?: VoidFunction;
};

export function Sidebar({ handleToggleSidebar }: SidebarMenuProps) {
  const { data: currentClientData } = useGetCurrentClient();
  const navigate = useNavigate();

  const handleNavigate = (path: string) => () => {
    handleToggleSidebar?.();
    navigate(path);
  };

  return (
    <>
      <div className="sticky top-0 z-40 pb-2 pt-5 xl:pb-5 2xl:pt-6">
        <AppLink to={appRoutes.main.welcome} onClick={handleToggleSidebar}>
          <AppLogo loadSymbol />
        </AppLink>
        {currentClientData?.outlet && (
          <OutletSection outlet={currentClientData.outlet} isSidebar />
        )}
      </div>
      <div className="h-[calc(100%-245px)] overflow-y-auto [&::-webkit-scrollbar]:hidden">
        <SidebarLinks onSidebarItemClick={handleNavigate} />
      </div>
    </>
  );
}
