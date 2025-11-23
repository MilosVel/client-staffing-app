import { ContentLayout } from '@/components/layouts';
import { useGetDailyShiftTimeline } from '@/features/timesheet/api/queries';
import { DailyShiftTimelineTable } from '@/features/timesheet/components/daily-shift-timeline-table/daily-shift-timeline-table';
import { DailyShiftTimelineFilters } from '@/features/timesheet/components/filters/daily-shift-timeline-filters';
import { createInitialReportsFilters } from '@/features/timesheet/config';
import { useFilters } from '@/hooks';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { SESSION_STORAGE_KEYS } from '@/shared/constants';
import { createOutletStartDate } from '@/shared/utils/create-outlet-start-date';
import { getWeekdayNumberFromName } from '@/utils/weekday';

export function DailyShiftTimelineRoute() {
  const { data: outlet } = useGetCurrentOutletDetails();

  const outletWeekStart = getWeekdayNumberFromName({
    weekdayName: outlet?.week_start_day || '',
  });

  const {
    isFilterActive,
    activeFilters,
    onFilterChange,
    onFilterRemove,
    onFilterReset,
    filterForm,
    pagination,
    onPaginationChange,
    onSearchSubmit,
    onSearchClear,
  } = useFilters({
    initialFilters: createInitialReportsFilters(
      outlet?.timezone
        ? createOutletStartDate(outletWeekStart, outlet?.timezone)
        : '',
    ),
    enabled: !!outlet?.timezone,
    storageKey: SESSION_STORAGE_KEYS.DAILY_TIMESHEET,
    blacklistFilters: ['start_time'],
  });

  const {
    data: dailyShiftTimelineresponse,
    isPending,
    isFetching,
  } = useGetDailyShiftTimeline({
    filters: activeFilters,
  });

  return (
    <>
      <ContentLayout routeTitle="Daily Shift Timeline">
        <div className="rounded-md border bg-card py-6">
          <DailyShiftTimelineFilters
            filterForm={filterForm}
            outletStartsWeekOnDay={outletWeekStart}
            initialTime={activeFilters.start_time}
            isFilterActive={isFilterActive}
            onFilterChange={onFilterChange}
            onFilterRemove={onFilterRemove}
            onFilterReset={onFilterReset}
            onSearchSubmit={onSearchSubmit}
            onSearchClear={onSearchClear}
          />

          <DailyShiftTimelineTable
            isLoading={isPending || isFetching}
            data={dailyShiftTimelineresponse}
            pagination={pagination}
            onPaginationChange={onPaginationChange}
          />
        </div>
      </ContentLayout>
    </>
  );
}
