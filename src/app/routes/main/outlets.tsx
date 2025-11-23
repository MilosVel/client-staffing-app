import { ContentLayout } from '@/components/layouts';
import { useGetOutletList } from '@/features/outlets/api/queries';
import { OutletFilters } from '@/features/outlets/components/filters/outlet-filters';
import { OutletsTable } from '@/features/outlets/components/outlets-table/outlets-table';
import { OUTLET_INITIAL_FILTERS } from '@/features/outlets/config';
import { useFilters } from '@/hooks';

export function OutletsRoute() {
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
    initialFilters: OUTLET_INITIAL_FILTERS,
  });

  const { data: outletList, isLoading } = useGetOutletList({
    filters: activeFilters,
  });

  return (
    <ContentLayout routeTitle="Outlets">
      <div className="rounded-md border bg-card py-6">
        <OutletFilters
          filterForm={filterForm}
          onFilterChange={onFilterChange}
          onFilterRemove={onFilterRemove}
          isFilterActive={isFilterActive}
          onFilterReset={onFilterReset}
          onSearchSubmit={onSearchSubmit}
          onSearchClear={onSearchClear}
        />

        <OutletsTable
          isLoading={isLoading}
          data={outletList}
          pagination={pagination}
          onPaginationChange={onPaginationChange}
        />
      </div>
    </ContentLayout>
  );
}
