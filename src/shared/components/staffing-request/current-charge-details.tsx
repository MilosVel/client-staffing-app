import { formatCurrency } from '@/utils/format-currency';

type CurrentChargeDetailsProps = {
  currentCharge: number;
  isTitleVisible: boolean;
};

export function CurrentChargeDetails({
  currentCharge,
  isTitleVisible,
}: CurrentChargeDetailsProps) {
  return (
    <p>
      {isTitleVisible && 'Current charge: '}
      {`${formatCurrency(currentCharge)}/h`}
    </p>
  );
}
