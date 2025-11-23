import { Search, X } from 'lucide-react';
import { type UseFormRegisterReturn } from 'react-hook-form';

import { Input } from '@/components/ui/form';
import { cn } from '@/utils/theme';

type SearchInputProps = {
  registration: Partial<UseFormRegisterReturn> | undefined;
  isFieldDirty: boolean;
  onInputSubmit: VoidFunction;
  handleClearSearch: VoidFunction;
  className?: string;
  placeholder?: string;
};

export function SearchInput({
  registration,
  isFieldDirty,
  onInputSubmit,
  handleClearSearch,
  className,
  placeholder = 'Name',
}: SearchInputProps) {
  const handleSearchSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onInputSubmit();
    }
  };

  return (
    <Input
      type="text"
      placeholder={placeholder}
      startIcon={<Search className="size-4" strokeWidth={1} />}
      registration={registration}
      onKeyDown={handleSearchSubmit}
      className={cn('pr-8 h-auto py-[10px]', className)}
      endIcon={isFieldDirty && <X className="size-4 cursor-pointer" />}
      onEndIconClick={handleClearSearch}
    />
  );
}
