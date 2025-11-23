import { memo } from 'react';

import type { IMemberDetails } from '@/api/clients/dto/shifts-dto';
import { Avatar } from '@/components/ui/avatar';
import { TableCell } from '@/components/ui/table/table';

type MemberCellProps = {
  member: IMemberDetails;
};

function MemberCellComponent({ member }: MemberCellProps) {
  return (
    <TableCell className="sticky-left-column w-48 min-w-48 bg-card p-2">
      <div className="flex items-center gap-x-2">
        <Avatar photo={member.photo_url} />
        <p className="break-words w-full">
          {member.first_name} {member.middle_name} {member.last_name}
        </p>
      </div>
    </TableCell>
  );
}

export const MemberCell = memo(MemberCellComponent);
