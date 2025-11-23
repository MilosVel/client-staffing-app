import { MapPin, SquarePen } from 'lucide-react';

import { ErrorMessage } from '@/components/ui/form/error-message';

type LocationPlaceholderProps = {
  onPlaceholderClick: VoidFunction;
  selectedAddress: string;
  errorMessage: string;
};

export function LocationPlaceholder({
  onPlaceholderClick,
  selectedAddress,
  errorMessage,
}: LocationPlaceholderProps) {
  return (
    <div>
      <p className="mb-2">Shift location</p>
      <div className="flex items-center gap-x-3">
        <button
          className="flex cursor-pointer w-full items-center gap-x-2 rounded-sm border border-border p-3 hover:bg-secondary"
          onClick={onPlaceholderClick}
          type="button"
        >
          <MapPin strokeWidth={1.5} className="size-5 text-muted-foreground" />
          <p className="text-muted-foreground">
            {selectedAddress || 'Add shift location'}
          </p>
        </button>
        {selectedAddress && (
          <div
            className="rounded-full border border-border bg-card p-2 hover:bg-secondary"
            role="button"
            onClick={onPlaceholderClick}
          >
            <SquarePen
              strokeWidth={1}
              className="size-5 cursor-pointer text-muted-foreground"
            />
          </div>
        )}
      </div>
      <ErrorMessage message={errorMessage} />
    </div>
  );
}
