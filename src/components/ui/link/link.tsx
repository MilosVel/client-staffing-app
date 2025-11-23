import { Link, type LinkProps } from 'react-router';

import { cn } from '@/utils/theme';

export function AppLink({ className, children, ...props }: LinkProps) {
  return (
    <Link
      className={cn('text-foreground hover:text-primary', className)}
      {...props}
    >
      {children}
    </Link>
  );
}
