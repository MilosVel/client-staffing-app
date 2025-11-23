import { memo } from 'react';

import { cn } from '@/utils/theme';

type OutletBusinessTypeProps = {
  outletBusinessType: string;
  className?: string;
  prefix?: string;
};

function OutletBusinessTypeComponent({
  outletBusinessType,
  prefix,
  className,
}: OutletBusinessTypeProps) {
  return (
    <span className={cn(className)}>
      {prefix}
      {outletBusinessType}
    </span>
  );
}

export const OutletBusinessType = memo(OutletBusinessTypeComponent);
