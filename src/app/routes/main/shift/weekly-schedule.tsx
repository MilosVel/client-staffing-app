import { useCallback } from 'react';

import { ContentLayout } from '@/components/layouts';
import { WeekDatePicker } from '@/components/ui/date-picker/week-date-picker';
import { Skeleton } from '@/components/ui/skeleton';
import {
  useGetMembersSchedule,
  useGetWeeklyOpenShifts,
} from '@/features/weekly-schedule/api/queries';
import { WeeklySchedulewModals } from '@/features/weekly-schedule/components/weekly-member-shifts-table/modal/weekly-schedule-modals';
import { WeeklyMemberShiftsTable } from '@/features/weekly-schedule/components/weekly-member-shifts-table/weekly-member-shifts-table';
import { WeeklyMemberShiftTablePagination } from '@/features/weekly-schedule/components/weekly-member-shifts-table/weekly-member-shifts-table-pagination';
import { createWeeklyMemberShiftsFilters } from '@/features/weekly-schedule/config';
import { useFilters } from '@/hooks';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { SearchInput } from '@/shared/components/search-input';
import { SESSION_STORAGE_KEYS } from '@/shared/constants';
import { createOutletStartDate } from '@/shared/utils/create-outlet-start-date';
import {
  convertDateToOutletMidnight,
  formatDateToTimezone,
  formatISOString,
} from '@/utils/format-date';
import { getWeekdayNumberFromName } from '@/utils/weekday';

export function WeeklyScheduleRoute() {
  const { data: outlet, isLoading: isLoadingOutletData } =
    useGetCurrentOutletDetails();
  const outletWeekStart = getWeekdayNumberFromName({
    weekdayName: outlet?.week_start_day || '',
  });

  const {
    activeFilters,
    onFilterChange,
    onFilterRemove,
    filterForm,
    onSearchSubmit,
    onSearchClear,
    onPaginate,
  } = useFilters({
    initialFilters: createWeeklyMemberShiftsFilters({
      startTime: outlet?.timezone
        ? convertDateToOutletMidnight(
            new Date(createOutletStartDate(outletWeekStart, outlet?.timezone)),
            outlet?.timezone,
          )
        : '',
    }),
    enabled: !!outlet?.timezone,
    storageKey: SESSION_STORAGE_KEYS.WEEKLY_SCHEDULE,
    blacklistFilters: ['start_time'],
  });

  const {
    data: weeklyMemberShiftsData,
    isPending: isInitialyLoadingWeeklyMemberShifts,
    isFetching: isLoadingWeeklyMemberShifts,
  } = useGetMembersSchedule({
    filters: activeFilters,
  });

  const {
    data: weeklyMemberOpenShiftsList,
    isPending: isInitialyLoadingWeeklyOpenShifts,
    isFetching: isLoadingWeeklyOpenShifts,
  } = useGetWeeklyOpenShifts({
    filters: activeFilters,
  });

  const selectedDate = activeFilters.start_time
    ? new Date(activeFilters.start_time)
    : new Date();

  const handleSearchSubmit = useCallback(() => {
    onSearchSubmit('name');
  }, [onSearchSubmit]);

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

  const handleClearSearch = useCallback(() => {
    onSearchClear('name');
  }, [onSearchClear]);

  const handleClearDate = useCallback(() => {
    onFilterRemove('start_time');
  }, [onFilterRemove]);

  const isInitialyLoadingQueries =
    isInitialyLoadingWeeklyMemberShifts || isInitialyLoadingWeeklyOpenShifts;

  const isRefetchingQueries =
    isLoadingWeeklyMemberShifts || isLoadingWeeklyOpenShifts;

  const isLoading = isInitialyLoadingQueries || isRefetchingQueries;
  const isSearchDirty = filterForm.getFieldState('name').isDirty;

  return (
    <ContentLayout routeTitle="Weekly schedule" className="pb-12">
      <div className="mb-4 max-w-[280px] bg-card dark:bg-sidebar-background/15 shadow-xs p-3">
        <p className="mb-2 font-lexend text-foreground">Select week</p>
        {isLoadingOutletData ? (
          <Skeleton className="my-4 h-4 w-full" />
        ) : (
          <WeekDatePicker
            placeholder="Select date"
            calendarStartDay={outletWeekStart}
            initialDate={selectedDate}
            onSubmitDate={(date) => {
              handleDateChange(date[0]);
            }}
            resetOnInitialDate
            onClearDate={handleClearDate}
            showArrows
          />
        )}
      </div>

      <WeeklyMemberShiftsTable
        memberScheduleItem={weeklyMemberShiftsData?.member_calendar_list ?? []}
        openShifts={weeklyMemberOpenShiftsList?.dates ?? []}
        isLoadingShifts={isLoading}
        selectedDate={selectedDate}
        searchMember={
          <SearchInput
            registration={filterForm.register('name')}
            handleClearSearch={handleClearSearch}
            onInputSubmit={handleSearchSubmit}
            isFieldDirty={isSearchDirty}
            className="h-auto py-[8px] md:w-[180px]"
          />
        }
      />

      {!!weeklyMemberShiftsData?.member_calendar_list?.length && (
        <WeeklyMemberShiftTablePagination
          totalPages={weeklyMemberShiftsData?.total_pages || 1}
          currentPage={activeFilters.page || 1}
          onPaginate={onPaginate}
        />
      )}

      <WeeklySchedulewModals />
    </ContentLayout>
  );
}
