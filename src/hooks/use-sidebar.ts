import type { ResolvedAppLinkItem } from '@/app/config/navigation-links';
import { initialSidebarLinks } from '@/app/config/navigation-links';
import { usePermissionsData } from '@/store/permissions/permissions-store';

export function useSidebar() {
  const { sidebar_policies, permissions } = usePermissionsData();

  const filteredRoutes = initialSidebarLinks.reduce(
    (initialValue: ResolvedAppLinkItem[], currentValue) => {
      const resolvedPath =
        typeof currentValue.path === 'function'
          ? currentValue.path(permissions)
          : currentValue.path;

      const isPolicyFound = currentValue.checkPolicy(sidebar_policies);

      if (isPolicyFound) {
        initialValue.push({
          ...currentValue,
          path: resolvedPath,
        });
      }

      return initialValue;
    },
    [],
  );

  return { sidebarAppLinks: filteredRoutes };
}
