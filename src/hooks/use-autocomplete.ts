import { useMapsLibrary } from '@vis.gl/react-google-maps';
import type { FormEvent } from 'react';
import { useCallback, useEffect, useState } from 'react';

import { useAutocompleteSuggestions } from './use-autocomplete-suggestions';

export function useAutocomplete({
  onLocationSelect,
  geocodingInput,
  setInitialLocation,
}: {
  onLocationSelect: (placeDetails: google.maps.places.Place | null) => void;
  geocodingInput?: string;
  setInitialLocation?: (placeDetails: google.maps.places.Place) => void;
}) {
  const [inputValue, setInputValue] = useState<string>(geocodingInput || '');

  const { suggestions, resetSession, isLoading } =
    useAutocompleteSuggestions(inputValue);

  const places = useMapsLibrary('places');

  useEffect(() => {
    if (geocodingInput) {
      setInputValue(geocodingInput);
    }
  }, [geocodingInput]);

  const onInputChange = (event: FormEvent<HTMLInputElement>) => {
    const value = (event.target as HTMLInputElement)?.value;
    setInputValue(value);
  };

  const handleSuggestionClick = useCallback(
    async (suggestion: google.maps.places.AutocompleteSuggestion) => {
      if (!places) return;
      if (!suggestion.placePrediction) return;

      const place = suggestion.placePrediction.toPlace();

      await place.fetchFields({
        fields: [
          'displayName',
          'formattedAddress',
          'addressComponents',
          'viewport',
          'location',
        ],
      });

      setInputValue('');

      resetSession();

      onLocationSelect(place);

      if (setInitialLocation) {
        setInitialLocation(place);
      }
    },
    [places, onLocationSelect, resetSession, setInitialLocation],
  );

  useEffect(() => {
    if (geocodingInput && !isLoading && suggestions.length > 0) {
      handleSuggestionClick(suggestions[0]);
    }
  }, [geocodingInput, suggestions, handleSuggestionClick, isLoading]);

  return {
    onInputChange,
    handleSuggestionClick,
    predictionResults: suggestions,
    isGeocoding: isLoading,
  };
}
