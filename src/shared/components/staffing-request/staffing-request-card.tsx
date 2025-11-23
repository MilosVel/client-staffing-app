import { cn } from '@/utils/theme';

export function StaffingRequestCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'mb-4 flex flex-col gap-3 rounded-sm bg-card dark:bg-sidebar-background/15 p-4 shadow-xs dark:shadow-[0_1px_4px_rgba(0,0,0,0.2)]',
        className,
      )}
    >
      {children}
    </div>
  );
}
