import { useMemo } from 'react';

import { useGetPositions } from '@/shared/api/queries/use-get-positions';
import {
  convertUppercaseToCapitalize,
  createSelectOption,
} from '@/utils/common';

export function usePositionSelectOptions() {
  const { data: positionsList = [] } = useGetPositions();

  const positions = useMemo(() => {
    return createSelectOption(positionsList, (position) => ({
      label: convertUppercaseToCapitalize(position.name),
      value: String(position.id),
    }));
  }, [positionsList]);

  return {
    positions,
  };
}
