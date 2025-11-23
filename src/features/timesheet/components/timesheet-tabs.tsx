import { Link, useLocation } from 'react-router';

import { useTimeSheetNavigationTabs } from '@/features/timesheet/hooks/';
import { convertKebabCaseToCapitalize } from '@/utils/common';
import { cn } from '@/utils/theme';

export function TimesheetTabs() {
  const { pathname } = useLocation();

  const parentPath = pathname?.split('/')?.[1];
  const childPath = pathname?.split('/')?.[2];

  const { timeSheetNavigationTabs } = useTimeSheetNavigationTabs();

  const renderedTimeSheetsTabs = timeSheetNavigationTabs.map((tab) => {
    const Icon = tab.icon;

    const isTabActive = childPath === tab.name;

    return (
      <li key={tab.name} className="flex justify-center flex-1">
        <Link
          to={`../${parentPath}/${tab.name}`}
          className={cn(
            'my-1 flex flex-1 cursor-pointer items-center justify-center gap-x-3 rounded-md border py-2 px-4',
            {
              'bg-primary/10 text-foreground': isTabActive,
            },
          )}
        >
          <div className="rounded-full bg-muted p-2">
            <Icon
              strokeWidth={2}
              className={cn('size-4', {
                'text-tab-active': isTabActive,
                'text-tab-inactive': !isTabActive,
              })}
            />
          </div>
          <p className="text-left font-lexend">
            {convertKebabCaseToCapitalize(tab.name)}
          </p>
        </Link>
      </li>
    );
  });

  return (
    <nav className="mt-1 flex justify-center">
      <ul className="flex w-[95%] gap-2 sm:w-3/5 md:w-2/5">
        {renderedTimeSheetsTabs}
      </ul>
    </nav>
  );
}
