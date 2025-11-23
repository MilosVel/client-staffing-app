import { useGetPositions } from '@/shared/api/queries';
import { formatCurrency } from '@/utils/format-currency';
import { cn } from '@/utils/theme';

type MemberPositionProps = {
  positionId: number;
  positionCharge?: number | null;
  className?: string;
  isChargeVisible?: boolean;
};

export function MemberPosition({
  positionId,
  positionCharge,
  className,
  isChargeVisible = true,
}: MemberPositionProps) {
  const { data: positionsList = [] } = useGetPositions();

  const currentPosition = positionsList.find(
    (position) => +position?.id === positionId,
  );

  return (
    <div>
      <p className={cn(className)}>{currentPosition?.name}</p>
      {isChargeVisible && typeof positionCharge === 'number' && (
        <p className="text-left text-success">{`${formatCurrency(positionCharge)}/h`}</p>
      )}
    </div>
  );
}
