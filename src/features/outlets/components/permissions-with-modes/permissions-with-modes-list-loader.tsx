import { Fragment } from 'react';

import { Skeleton } from '@/components/ui/skeleton';

export function PermissionsWithModesListLoader() {
  const skeletonItems = Array.from({ length: 10 }, (_, i) => (
    <Fragment key={i}>
      <div>
        <Skeleton className="h-4 w-[150px]" />
      </div>
      <div className="grid grid-cols-2 gap-4 md:flex">
        <Skeleton className="h-4 w-full md:w-1/2" />
        <Skeleton className="h-4 w-full" />
      </div>
    </Fragment>
  ));

  return <div className="flex flex-col gap-3 pb-4">{skeletonItems}</div>;
}
