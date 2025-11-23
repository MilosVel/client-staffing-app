import { TableCell, TableRow } from '@/components/ui/table/table';
import { cn } from '@/utils/theme';

export function NoMembersInfo() {
  return (
    <TableRow>
      <TableCell
        className={cn(
          'p-0.5 px-2 py-4 text-center hover:bg-muted dark:hover:bg-muted/80',
        )}
        colSpan={8}
      >
        No members for selected weekday
      </TableCell>
    </TableRow>
  );
}
