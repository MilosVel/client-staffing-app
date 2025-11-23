import { memo } from 'react';

import { Badge, type BadgeVariant } from '@/components/ui/badge';
import { OUTLET_STATUS } from '@/shared/constants';
import { convertUppercaseToCapitalize } from '@/utils/common';

const outletBadgeVariants: Record<string, BadgeVariant> = {
  [OUTLET_STATUS.VERIFIED]: 'outlineGreen',
  [OUTLET_STATUS.IN_REVIEW]: 'outlineInfo',
};

type OutletStatusBadgeProps = {
  outletStatus: string;
};

function OutletStatusBadgeComponent({ outletStatus }: OutletStatusBadgeProps) {
  const badgeVariant = outletBadgeVariants[outletStatus];

  return (
    <Badge variant={badgeVariant} className="text-center w-max">
      {convertUppercaseToCapitalize(outletStatus)}
    </Badge>
  );
}

export const OutletStatusBadge = memo(OutletStatusBadgeComponent);
