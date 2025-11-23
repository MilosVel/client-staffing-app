import { Slot } from '@radix-ui/react-slot';
import { type VariantProps } from 'class-variance-authority';

import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/utils/theme';

import { buttonVariants } from './variants';

export function Button({
  className,
  variant,
  size,
  asChild = false,
  children,
  isLoading,
  icon,
  withIconSpacing = true,
  iconPosition = 'left',
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    isLoading?: boolean;
    icon?: React.ReactNode;
    withIconSpacing?: boolean;
    iconPosition?: 'left' | 'right';
  }) {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={props.ref}
      {...props}
    >
      {isLoading && <Spinner size={14} className="text-current" />}
      {!isLoading && icon && iconPosition === 'left' && (
        <span
          className={cn({
            'mr-2': withIconSpacing,
          })}
        >
          {icon}
        </span>
      )}
      <span className="mx-0.5">{children}</span>
      {!isLoading && icon && iconPosition === 'right' && (
        <span
          className={cn({
            'ml-2': withIconSpacing,
          })}
        >
          {icon}
        </span>
      )}
    </Comp>
  );
}
