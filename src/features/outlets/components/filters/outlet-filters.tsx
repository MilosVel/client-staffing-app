import { useCallback } from 'react';
import { type UseFormReturn } from 'react-hook-form';

import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/form/select';
import { useOutletSelectOptions } from '@/features/outlets/hooks';
import { SearchInput } from '@/shared/components/search-input';
import { usePermissionsData } from '@/store/permissions/permissions-store';
import type { GlobalFilters } from '@/types';
import { cn } from '@/utils/theme';

type OutletFiltersProps = {
  isFilterActive: boolean;
  filterForm: UseFormReturn<GlobalFilters>;
  onFilterChange: (newValues: GlobalFilters) => void;
  onFilterRemove: (name: keyof GlobalFilters) => void;
  onSearchSubmit: (name: keyof GlobalFilters) => void;
  onSearchClear: (name: keyof GlobalFilters) => void;
  onFilterReset: VoidFunction;
};

export function OutletFilters({
  filterForm,
  onFilterChange,
  onFilterRemove,
  isFilterActive,
  onFilterReset,
  onSearchSubmit,
  onSearchClear,
}: OutletFiltersProps) {
  const { permissions } = usePermissionsData();

  const { contactTypes, roles } = useOutletSelectOptions();

  const handleSearchSubmit = useCallback(() => {
    onSearchSubmit('name');
  }, [onSearchSubmit]);

  const handleClearSearch = useCallback(() => {
    onSearchClear('name');
  }, [onSearchClear]);

  const isSearchDirty = filterForm.getFieldState('name').isDirty;

  return (
    <div
      className={cn(
        'mb-4 flex flex-col justify-between px-4 md:gap-x-5 lg:mb-0 lg:flex-row',
        {
          'md:flex-row': !isFilterActive,
        },
      )}
    >
      <div className="mb-4 flex flex-col md:flex-row md:items-center md:gap-x-4">
        <SearchInput
          registration={filterForm.register('name')}
          handleClearSearch={handleClearSearch}
          onInputSubmit={handleSearchSubmit}
          isFieldDirty={isSearchDirty}
        />

        <WithContentPolicyGuard
          isPolicyValid={permissions?.company?.view_roles?.read}
        >
          <Select
            name="role_name"
            control={filterForm.control}
            placeholder="Role"
            options={roles}
            onChange={(value) => {
              onFilterChange({ role_name: value as string });
            }}
            onClear={() => onFilterRemove('role_name')}
            className="py-[9px]"
          />
        </WithContentPolicyGuard>

        <WithContentPolicyGuard
          isPolicyValid={permissions?.company?.outlet_definitions?.read}
        >
          <Select
            name="contact_type"
            control={filterForm.control}
            placeholder="Contact type"
            options={contactTypes}
            onChange={(value) => {
              onFilterChange({ contact_type: value as string });
            }}
            onClear={() => onFilterRemove('contact_type')}
            className="py-[9px]"
          />
        </WithContentPolicyGuard>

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
