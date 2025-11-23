import { Skeleton } from '@/components/ui/skeleton';

export function NotificationsLoader() {
  return (
    <div className="flex items-start gap-3 p-4">
      <Skeleton className="size-10 rounded-md" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-48" />
      </div>
    </div>
  );
}
