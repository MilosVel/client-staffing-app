import { useLocation } from 'react-router';

import { useSidebar } from '@/hooks';
import { getBasePath } from '@/utils/path';
import { cn } from '@/utils/theme';

type SidebarLinksProps = {
  onSidebarItemClick: (path: string) => VoidFunction;
};

export function SidebarLinks({ onSidebarItemClick }: SidebarLinksProps) {
  const { sidebarAppLinks } = useSidebar();
  const { pathname } = useLocation();

  return (
    <ul className="flex flex-col">
      {sidebarAppLinks.map((link) => {
        const Icon = link.icon;

        const currentItemBasePath = getBasePath(link.path);
        const isPathActive = pathname.startsWith(currentItemBasePath);

        return (
          <li
            key={link.name}
            onClick={onSidebarItemClick(link.path)}
            className="group relative my-1.5 flex cursor-pointer items-center justify-between rounded-md px-3 font-medium transition-colors duration-200 2xl:mx-3 2xl:my-2"
          >
            <div className="flex w-full flex-row items-center gap-2 xl:flex-col xl:justify-center">
              <div
                className={cn(
                  'relative flex h-[30px] w-[70px] items-center justify-center overflow-hidden rounded-full bg-white xl:h-[40px] xl:w-[55px]',
                  isPathActive
                    ? 'text-black'
                    : 'bg-black dark:bg-background/70 group-hover:bg-white',
                )}
              >
                <Icon
                  className={cn(
                    'inline-flex h-6 w-6 items-center justify-center rounded-md [&>svg]:h-[20px] [&>svg]:w-[20px]',
                    isPathActive
                      ? 'bg-white text-black'
                      : 'text-white group-hover:text-black',
                  )}
                  strokeWidth={1}
                />

                <span
                  className={cn(
                    'absolute left-0 top-0 h-px w-full bg-white',
                    isPathActive
                      ? 'group:hover:bg-black'
                      : 'bg-black dark:bg-background/70 group-hover:bg-gray-500',
                  )}
                />
                <span
                  className={cn(
                    'absolute bottom-0 left-0 h-px w-full bg-white',
                    isPathActive
                      ? 'group:hover:bg-black'
                      : 'bg-black dark:bg-background/70 group-hover:bg-gray-500',
                  )}
                />
              </div>
              <p className="flex-1 text-center text-white">{link.name}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
