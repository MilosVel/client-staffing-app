import { MapPin } from 'lucide-react';

import type { IStaffingChoiceItem } from '@/api/clients/dto/shifts-dto';
import { useGetStaffingChoices } from '@/features/staffing-request/api/queries';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { formatAddress } from '@/utils/format-address';

type StaffingChoicesProps = {
  onStaffingChoiceClick: (
    choice: IStaffingChoiceItem & {
      formattedAddress: string;
    },
  ) => void;
};

export function StaffingChoices({
  onStaffingChoiceClick,
}: StaffingChoicesProps) {
  const { data: outlet } = useGetCurrentOutletDetails();

  const { data: staffingChooices } = useGetStaffingChoices({
    outletId: outlet?.id as number,
  });

  const addressesToSelect = staffingChooices?.addresses ?? [];

  const renderedStaffingChoices = addressesToSelect.map((address) => {
    const formattedAddress = formatAddress(address);

    return (
      <li
        key={`${address?.latitude}-${address.longitude}`}
        className="flex cursor-pointer items-center gap-x-3 rounded-md p-2 py-3 dark:text-muted-foreground hover:bg-secondary"
        onMouseDownCapture={() =>
          onStaffingChoiceClick({
            ...address,
            formattedAddress,
          })
        }
      >
        <MapPin strokeWidth={1.5} className="text-muted-foreground" />
        <p>{formattedAddress}</p>
      </li>
    );
  });

  if (!addressesToSelect.length) return null;

  return (
    <div className="absolute z-10 mt-1 flex w-full flex-col gap-y-2 rounded-md bg-card px-2 py-4 shadow-xs">
      <p className="mx-2 text-xs uppercase dark:text-muted-foreground">
        Previous locations
      </p>
      <ul className="max-h-44 overflow-scroll">{renderedStaffingChoices}</ul>
    </div>
  );
}
