import type { CommonGroupOption, GroupedOption, SelectOption } from '@/types';

export function groupBy<T, K extends keyof T>(items: T[], key: K) {
  const groups = items
    .reduce((acc, item) => {
      const groupKey = String(item[key]);
      if (!acc.has(groupKey)) {
        acc.set(groupKey, { title: groupKey, data: [] });
      }
      acc.get(groupKey)?.data.push(item);
      return acc;
    }, new Map<string, CommonGroupOption<T>>())
    .values();

  return Array.from(groups);
}

export function createSelectGroup<T>(
  items: T[],
  key: keyof T,
  formatItem: (item: T) => SelectOption,
): GroupedOption[] {
  const groups = items
    .reduce((acc, current) => {
      const groupKey = String(current[key]);

      const { label, value } = formatItem(current);

      if (!acc.has(groupKey)) {
        acc.set(groupKey, {
          label: groupKey,
          options: [],
        });
      }

      acc.get(groupKey)?.options.push({ label, value });

      return acc;
    }, new Map<string, GroupedOption>())
    .values();

  return Array.from(groups);
}

export function createSelectOption<T>(
  items: T[] = [],
  formatItem: (item: T) => SelectOption,
): SelectOption[] {
  return items.map(formatItem);
}

export function convertStringToLowercase(text: string) {
  return text.toLowerCase();
}

export function removeEmptyValuesFromObject(obj: Record<string, unknown>) {
  return Object.fromEntries(Object.entries(obj).filter(([_, v]) => v !== ''));
}

export function convertUppercaseToCapitalize(text: string) {
  return (
    text.charAt(0).toUpperCase() +
    text.slice(1).replaceAll('_', ' ').toLowerCase()
  );
}

export function convertKebabCaseToCapitalize(text: string) {
  return text[0].toUpperCase() + text.slice(1).replace('-', ' ').toLowerCase();
}

export function isTruthyValue(value: unknown) {
  if (Array.isArray(value)) {
    return value.length > 0;
  }

  if (typeof value === 'object') {
    return Object.keys(value as Record<string, unknown>).length > 0;
  }

  if (typeof value === 'string') {
    return value.trim().length > 0;
  }

  return !!value;
}

export function createNumberRange(start: number, end: number): number[] {
  const result: number[] = [];
  for (let i = start; i <= end; i++) {
    result.push(i);
  }
  return result;
}

export function generateMinutesWithInterval(interval: number = 5) {
  return Array.from({ length: Math.ceil(61 / interval) }, (_, index) => {
    const minuteValue = index * interval;
    return {
      value: String(minuteValue),
      label: `${minuteValue} min`,
    };
  });
}

export function findArrayUnion<T>(arr1: T[], arr2: T[]) {
  const set1 = new Set(arr1);

  return [...new Set(arr2.filter((item) => set1.has(item)))];
}

export const pluralize = (
  count: number,
  singular: string,
  plural?: string,
): string => {
  if (count === 1) {
    return singular;
  }
  return plural || `${singular}s`;
};
