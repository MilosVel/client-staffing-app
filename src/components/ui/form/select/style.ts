export const selectStyles = {
  controlStyles: {
    base: 'min-w-[180px] border border-border rounded-md hover:cursor-pointer! hover:bg-secondary py-px px-3',
    focus: 'border-border ring-ring ring-primary-500',
    nonFocus: 'border-border',
  },
  placeholderStyles: 'text-muted-foreground text-sm ml-1',
  selectInputStyles: 'text-muted-foreground text-sm ml-1',
  valueContainerStyles: 'text-foreground text-sm',
  singleValueStyles: 'ml-1',
  multiValueStyles:
    'ml-1 bg-background border border-border rounded items-center py-px pl-2 pr-1 gap-1.5',
  multiValueLabelStyles: 'leading-6 py-px',
  multiValueRemoveStyles:
    'border border-border bg-background hover:bg-destructive hover:text-destructive-foreground text-muted-foreground hover:border-destructive rounded-md',
  indicatorsContainerStyles: '',
  clearIndicatorStyles:
    'text-muted-foreground p-1 rounded-md hover:text-destructive',
  indicatorSeparatorStyles: 'bg-transparent',
  dropdownIndicatorStyles: 'hover:text-foreground text-muted-foreground',
  menuStyles: 'mt-2 p-2 border border-border bg-card text-sm rounded-md',
  optionsStyle:
    'bg-card p-2 border-0 text-base hover:bg-secondary hover:cursor-pointer! text-foreground',
  groupHeadingStyles:
    'ml-1 mt-2 mb-1 font-semibold uppercase text-muted-foreground text-xs bg-background',
  noOptionsMessageStyles: 'text-muted-foreground bg-background',
};
