import { MapPin, Phone } from 'lucide-react';

import type { IOutletManager } from '@/api/outlets/dto/outlets-dto';
import { StaffingRequestCard } from '@/shared/components/staffing-request/staffing-request-card';
import { removeLeadingOneFromPhone } from '@/utils/format-phone';

type SelectedEventSiteProps = {
  selectedAddress: string;
  managersList: IOutletManager[];
  selectedManagersId: string[];
};

export function SelectedEventSite({
  selectedAddress,
  managersList,
  selectedManagersId,
}: SelectedEventSiteProps) {
  const managerIds = new Set(
    selectedManagersId.map((managerId) => managerId) || [],
  );

  const selectedManagersData = managersList.filter((item) =>
    managerIds.has(String(item.manager.id)),
  );

  const renderedManagers = selectedManagersData.map((manager) => {
    return (
      <div
        key={manager.manager.id}
        className="flex items-center gap-x-3 not-last:mb-4"
      >
        <p>
          {manager.manager.full_name} -{' '}
          <span className="text-muted-foreground">
            {removeLeadingOneFromPhone(manager.manager.phone_number)}
          </span>
        </p>
      </div>
    );
  });

  return (
    <div>
      <h3 className="my-3">Event site</h3>
      <StaffingRequestCard>
        <div className="mb-3 flex items-center gap-x-2">
          <MapPin strokeWidth={1.5} className="size-5 text-muted-foreground" />
          <p>{selectedAddress}</p>
        </div>
        <div className="flex gap-x-2">
          <p>
            <Phone strokeWidth={1.5} className="size-5 text-muted-foreground" />
          </p>
          <div className="flex flex-col">{renderedManagers}</div>
        </div>
      </StaffingRequestCard>
    </div>
  );
}
