import { type Day } from 'date-fns';
import { useCallback } from 'react';
import { type UseFormReturn } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { SingleDatePicker } from '@/components/ui/date-picker';
import { Select } from '@/components/ui/form/select';
import { Skeleton } from '@/components/ui/skeleton';
import { DAILY_REPORT_SORTING_OPTIONS } from '@/features/timesheet/config';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { SearchInput } from '@/shared/components/search-input';
import { usePositionSelectOptions } from '@/shared/hooks';
import type { GlobalFilters } from '@/types';
import { formatDateToTimezone, formatISOString } from '@/utils/format-date';
import { cn } from '@/utils/theme';

type DailyShiftTimelineProps = {
  isFilterActive: boolean;
  filterForm: UseFormReturn<GlobalFilters>;
  onFilterChange: (newValues: GlobalFilters) => void;
  onFilterRemove: (name: keyof GlobalFilters) => void;
  onSearchSubmit: (name: keyof GlobalFilters) => void;
  onSearchClear: (name: keyof GlobalFilters) => void;
  onFilterReset: VoidFunction;
  outletStartsWeekOnDay: Day;
  initialTime?: string;
};

export function DailyShiftTimelineFilters({
  filterForm,
  onFilterChange,
  onFilterRemove,
  isFilterActive,
  onFilterReset,
  onSearchSubmit,
  onSearchClear,
  outletStartsWeekOnDay,
  initialTime,
}: DailyShiftTimelineProps) {
  const { data: outlet, isLoading: isLoadingOutletData } =
    useGetCurrentOutletDetails();
  const { positions } = usePositionSelectOptions();

  const handleSearchSubmit = useCallback(() => {
    onSearchSubmit('name');
  }, [onSearchSubmit]);

  const handleClearSearch = useCallback(() => {
    onSearchClear('name');
  }, [onSearchClear]);

  const handleDateChange = useCallback(
    (date: Date) => {
      const dateInOutletZone = formatDateToTimezone({
        date,
        formatOption: "yyyy-MM-dd'T'HH:mm:ssXXX",
        timezone: outlet?.timezone,
      });

      const outletUtcTime = formatISOString({
        date: dateInOutletZone,
        formatOption: "yyyy-MM-dd'T'HH:mm:ssXXX",
        timezone: 'UTC',
      });

      onFilterChange({
        start_time: outletUtcTime,
        page: 1,
        name: '',
      });
    },
    [onFilterChange, outlet?.timezone],
  );

  const isSearchDirty = filterForm.getFieldState('name').isDirty;

  return (
    <div
      className={cn(
        'mb-4 flex flex-col justify-between px-4 md:gap-x-2 lg:mb-0 xl:flex-row',

        {
          'md:flex-row': !isFilterActive,
        },
      )}
    >
      <div className="mb-4 flex flex-1 flex-col md:gap-x-3 xl:flex-row xl:items-center">
        {isLoadingOutletData ? (
          <Skeleton className="my-4 h-4 min-w-[150px]" />
        ) : (
          <SingleDatePicker
            placeholder="Select date"
            calendarStartDay={outletStartsWeekOnDay}
            initialDate={initialTime ? new Date(initialTime) : undefined}
            onSubmitDate={handleDateChange}
            resetOnInitialDate
            className="py-[9px]"
            onClearDate={() => onFilterRemove('start_time')}
            showArrows
          />
        )}

        <SearchInput
          registration={filterForm.register('name')}
          handleClearSearch={handleClearSearch}
          onInputSubmit={handleSearchSubmit}
          isFieldDirty={isSearchDirty}
        />

        <Select
          name="position_id"
          control={filterForm.control}
          placeholder="Position"
          options={positions}
          onChange={(value) => {
            onFilterChange({ position_id: value as string });
          }}
          onClear={() => onFilterRemove('position_id')}
          className="py-[9px]"
        />

        <div className="flex items-center gap-x-1">
          <p className="mt-1">Sort by:</p>
          <Select
            name="sort"
            control={filterForm.control}
            placeholder="Sort"
            options={DAILY_REPORT_SORTING_OPTIONS}
            onChange={(value) => {
              onFilterChange({ sort: value as string });
            }}
            onClear={() => onFilterRemove('sort')}
            isClearable={false}
            className="py-[9px]"
          />
        </div>

        {isFilterActive && (
          <Button
            variant="link"
            className="w-fit p-0 pt-1 underline-offset-0 hover:no-underline"
            onClick={onFilterReset}
          >
            Clear filters
          </Button>
        )}
      </div>
    </div>
  );
}
