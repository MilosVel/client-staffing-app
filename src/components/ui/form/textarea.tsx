import type { UseFormRegisterReturn } from 'react-hook-form';

import { cn } from '@/utils/theme';

import type { FieldWrapperPassThroughProps } from './field-wrapper';
import { FieldWrapper } from './field-wrapper';

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> &
  FieldWrapperPassThroughProps &
  React.ComponentProps<'textarea'> & {
    className?: string;
    customLabel?: boolean;
    registration?: Partial<UseFormRegisterReturn>;
    customContent?: React.ReactNode;
  };

function Textarea({
  className,
  label,
  error,
  registration,
  customLabel,
  customContent,
  ...props
}: TextareaProps) {
  return (
    <FieldWrapper label={label} error={error} customLabel={customLabel}>
      {customContent && <div className="mb-1.5">{customContent}</div>}
      <textarea
        className={cn(
          'flex min-h-[60px] w-full resize-none rounded-md border border-input bg-transparent px-3 py-2 font-inter text-sm shadow-xs placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        ref={props.ref}
        {...registration}
        {...props}
      />
    </FieldWrapper>
  );
}

export { Textarea };
