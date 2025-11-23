import { ContentLayout } from '@/components/layouts';
import { useGetWeeklyReportOverview } from '@/features/timesheet/api/queries';
import { WeeklyReportFilters } from '@/features/timesheet/components/filters/weekly-report-filters';
import { WeeklyReportOverviewTable } from '@/features/timesheet/components/weekly-report-overview/weekly-report-overview-table';
import { createInitialReportsFilters } from '@/features/timesheet/config';
import { useFilters } from '@/hooks';
import { useGetCurrentOutletDetails } from '@/shared/api/queries/use-get-current-outlet-details';
import { SESSION_STORAGE_KEYS } from '@/shared/constants';
import { createOutletStartDate } from '@/shared/utils/create-outlet-start-date';
import { getWeekdayNumberFromName } from '@/utils/weekday';

export function WeeklyReportRoute() {
  const { data: outlet } = useGetCurrentOutletDetails();

  const outletWeekStart = getWeekdayNumberFromName({
    weekdayName: outlet?.week_start_day || '',
  });

  const {
    isFilterActive,
    activeFilters,
    onFilterChange,
    onFilterSubmit,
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
    storageKey: SESSION_STORAGE_KEYS.WEEKLY_TIMESHEET,
    blacklistFilters: ['start_time'],
  });

  const {
    data: weeklyReportOverviewResponse,
    isPending,
    isFetching,
  } = useGetWeeklyReportOverview({
    filters: activeFilters,
  });

  return (
    <>
      <ContentLayout routeTitle="Weekly report">
        <div className="rounded-md border bg-card py-6">
          <WeeklyReportFilters
            initialTime={activeFilters.start_time}
            outletStartsWeekOnDay={outletWeekStart}
            filterForm={filterForm}
            onFilterSubmit={onFilterSubmit}
            onFilterChange={onFilterChange}
            onFilterRemove={onFilterRemove}
            isFilterActive={isFilterActive}
            onFilterReset={onFilterReset}
            onSearchSubmit={onSearchSubmit}
            onSearchClear={onSearchClear}
          />

          <WeeklyReportOverviewTable
            isLoading={isPending || isFetching}
            data={weeklyReportOverviewResponse}
            pagination={pagination}
            onPaginationChange={onPaginationChange}
          />
        </div>
      </ContentLayout>
    </>
  );
}
