import { Bell } from 'lucide-react';

export function NotificationEmpty() {
  return (
    <div className="flex flex-col items-center justify-center h-[200px] text-muted-foreground">
      <Bell className="size-12 mb-2" />
      <p>All caught up!</p>
      <p className="text-sm">You are all caught up with your notifications</p>
    </div>
  );
}
