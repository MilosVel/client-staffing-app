import { ContentLayout } from '@/components/layouts';
import { useGetCurrentClient } from '@/features/auth/api/queries';
import { ManagerSection } from '@/features/dashboard/components/manager-section/manager-section';
import { OutletSection } from '@/features/dashboard/components/outlet-section/outlet-section';

export function DashboardRoute() {
  const { data: currentClientData } = useGetCurrentClient();

  return (
    <ContentLayout>
      {currentClientData?.outlet && (
        <OutletSection outlet={currentClientData.outlet} />
      )}
      <ManagerSection manager={currentClientData?.manager} />
    </ContentLayout>
  );
}
