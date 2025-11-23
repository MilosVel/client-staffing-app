import { Info } from 'lucide-react';

import { cn } from '@/utils/theme';

type InfoAlertProps = {
  content: React.ReactNode;
  className?: string;
};

export function InfoAlert({ content, className }: InfoAlertProps) {
  return (
    <div
      className={cn(
        'mt-2 flex items-center gap-x-3 rounded-md bg-secondary p-3',
        className,
      )}
    >
      <div>
        <Info className="size-6 text-secondary-foreground" strokeWidth={1.5} />
      </div>
      <div className="space-y-2 text-secondary-foreground font-lexend leading-4.5">
        {content}
      </div>
    </div>
  );
}
