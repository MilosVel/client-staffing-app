import { Info } from 'lucide-react';

import { cn } from '@/utils/theme';

type WarningProps = {
  content: React.ReactNode;
  className?: string;
};

export function WarningAlert({ content, className }: WarningProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-x-2 rounded-md bg-warning-foreground dark:bg-warning/20 p-3',
        className,
      )}
    >
      <div>
        <Info className="size-6 text-warning" strokeWidth={1.5} />
      </div>
      <div className="font-lexend text-warning leading-4.5">{content}</div>
    </div>
  );
}
