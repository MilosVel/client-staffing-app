import '@tanstack/react-table';

import type { IGetCustomChoiceMember } from '@/api/clients/dto/shifts-dto';

declare module '@tanstack/react-table' {
  interface TableMeta {
    currentOutletId?: number;
    outletTimezone?: string;
    selected_staff?: number[];
    handleSelectStaff?: (selectedStaff: IGetCustomChoiceMember) => void;
  }
}

declare module '@tanstack/react-table' {
  interface ColumnMeta {
    headerClassName?: string;
    cellClassName?: string;
  }
}
