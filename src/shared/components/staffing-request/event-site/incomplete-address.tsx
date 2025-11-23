import { addressPartsMap } from '@/features/staffing-request/config';

type IncompleteAddressProps = {
  addressMissingParts: string[];
  enteredAddress: string;
};

export function IncompleteAddress({
  addressMissingParts,
  enteredAddress,
}: IncompleteAddressProps) {
  const mappedItems = addressMissingParts.map(
    (item) => addressPartsMap[item] || item,
  );

  return (
    <div className="flex flex-col gap-y-4">
      <p>
        You entered: <span className="font-lexend">{enteredAddress}</span>
      </p>
      <div className="flex flex-col gap-y-1">
        <p>Please enter full address including</p>
        <p className="font-lexend">{mappedItems?.join(', ')}</p>
      </div>
    </div>
  );
}
