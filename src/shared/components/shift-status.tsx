import { memo } from 'react';

import { getShiftCardStyle, getShiftStatus } from '@/shared/utils';
import { convertUppercaseToCapitalize } from '@/utils/common';
import { cn } from '@/utils/theme';

type ShiftStatusProps = {
  shiftStatus: string;
  className?: string;
};

function ShiftStatusComponent({ shiftStatus, className }: ShiftStatusProps) {
  const status = getShiftStatus(shiftStatus);
  const { text } = getShiftCardStyle(shiftStatus);

  return (
    <p className={cn(text, className)}>
      {convertUppercaseToCapitalize(status)}
    </p>
  );
}

export const ShiftStatus = memo(ShiftStatusComponent);
