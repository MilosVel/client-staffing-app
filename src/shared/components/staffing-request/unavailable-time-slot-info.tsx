import { Info } from 'lucide-react';

export function UnavailableTimeSlotInfo() {
  return (
    <div className="flex items-center gap-x-2 rounded-md bg-destructive/10 dark:bg-destructive/20 p-3">
      <Info className="size-6 text-destructive" strokeWidth={1.5} />
      <p className="font-lexend text-destructive">
        Selected time slot is not available!
      </p>
    </div>
  );
}
