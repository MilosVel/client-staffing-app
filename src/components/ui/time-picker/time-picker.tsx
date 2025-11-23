import { useMemo } from 'react';
import type { Control, FieldError, FieldValues } from 'react-hook-form';
import type { GroupBase } from 'react-select';

import { Select } from '@/components/ui/form/select';
import { generateTimeOptionsExcludingUnavailable } from '@/shared/utils';
import type { MemberTimeEntry } from '@/store/weekly-schedule/initial-state';
import type { SelectOption, TransformedScheduleEntry } from '@/types';
import { generateTimeOptions } from '@/utils/format-time';
import { cn } from '@/utils/theme';

type TimePickerProps<T extends FieldValues> = {
  control: Control<T>;
  error?: FieldError;
  name: string;
  labelText: string;
  timeInterval: number;
  placeholder: string;
  onChange?: ((value: string | string[]) => void) | undefined;
  maxMenuHeight?: number;
  isClearable?: boolean;
  unavailableTimeSlots?: MemberTimeEntry[];
  allEntries?: TransformedScheduleEntry[];
  currentDate?: string;
  isStartTimePicker?: boolean;
  className?: string;
};

export function TimePicker<T extends FieldValues>({
  error,
  control,
  name,
  labelText,
  timeInterval,
  placeholder,
  onChange,
  maxMenuHeight,
  isClearable = false,
  unavailableTimeSlots,
  allEntries,
  currentDate,
  isStartTimePicker = false,
  className,
}: TimePickerProps<T>) {
  const timeOptions = useMemo(() => {
    if (!unavailableTimeSlots) {
      return generateTimeOptions(timeInterval);
    }

    return generateTimeOptionsExcludingUnavailable(
      timeInterval,
      unavailableTimeSlots,
      allEntries,
      currentDate,
      isStartTimePicker,
    );
  }, [
    timeInterval,
    unavailableTimeSlots,
    allEntries,
    currentDate,
    isStartTimePicker,
  ]);

  const isOptionDisabled = (option: SelectOption | GroupBase<SelectOption>) => {
    return (option as SelectOption)?.unavailable || false;
  };

  return (
    <Select
      error={error}
      name={name}
      control={control}
      label={labelText}
      placeholder={placeholder}
      options={timeOptions}
      className={cn('py-[11px]', className)}
      onChange={onChange}
      maxMenuHeight={maxMenuHeight}
      isClearable={isClearable}
      isOptionDisabled={isOptionDisabled}
      formatOptionLabel={(option) => {
        const timeOption = option as SelectOption;

        return (
          <div className="flex items-center gap-x-3">
            {timeOption.label}
            {timeOption?.unavailable && ' - Unavailable'}
          </div>
        );
      }}
    />
  );
}
