import { Info } from 'lucide-react';

import { cn } from '@/utils/theme';

type ErrorAlertProps = {
  content: React.ReactNode;
  className?: string;
};

export function ErrorAlert({ className, content }: ErrorAlertProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-x-2 rounded-md bg-destructive/10 dark:bg-destructive/20 p-3',
        className,
      )}
    >
      <div>
        <Info className="size-6 text-destructive" strokeWidth={1.5} />
      </div>
      <div className="font-lexend text-destructive leading-4.5">{content}</div>
    </div>
  );
}
