import { MapPin } from 'lucide-react';
import type { FormEvent } from 'react';
import { type FieldError, type UseFormRegisterReturn } from 'react-hook-form';

import { Input } from '@/components/ui/form';
import { useAutocomplete, useFocusedInput } from '@/hooks';

type AddressAutocompleteProps = {
  onLocationSelect: (place: google.maps.places.Place | null) => void;
  registration: Partial<UseFormRegisterReturn>;
  error: FieldError | undefined;
  placeholder: string;
  customList?: React.JSX.Element | null;
};

export function AddressAutocomplete({
  onLocationSelect,
  registration,
  error,
  placeholder,
  customList,
}: AddressAutocompleteProps) {
  const { predictionResults, onInputChange, handleSuggestionClick } =
    useAutocomplete({
      onLocationSelect,
    });

  const { isInputFocused, handleInputFocus } = useFocusedInput();

  const renderedPredictions = isInputFocused &&
    predictionResults.length > 0 && (
      <ul className="z-10 mt-1 flex w-full flex-col gap-y-2 rounded-md bg-popover px-2 py-4 shadow-xs absolute [transform:translateZ(0)]">
        {predictionResults.map((prediction) => {
          return (
            <li
              key={prediction.placePrediction?.placeId}
              className="flex cursor-pointer items-center gap-x-3 rounded-md p-2 hover:bg-accent/50"
              onMouseDownCapture={() => handleSuggestionClick(prediction)}
            >
              <MapPin strokeWidth={1.5} />
              {prediction.placePrediction?.text.text}
            </li>
          );
        })}
      </ul>
    );

  const handleInputChange = (event: FormEvent<HTMLInputElement>) => {
    onInputChange(event);
    registration?.onChange?.(event);
  };

  const isCustomListVisible = isInputFocused && !!customList;

  return (
    <div className="relative">
      <Input
        type="text"
        placeholder={placeholder}
        label="Type and select from the recommendations"
        error={error}
        registration={registration}
        onChange={handleInputChange}
        onFocus={handleInputFocus}
        onBlur={handleInputFocus}
      />
      {isCustomListVisible ? customList : renderedPredictions}
    </div>
  );
}
