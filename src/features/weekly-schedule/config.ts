import type { GlobalFilters } from '@/types';

export const createWeeklyMemberShiftsFilters = ({
  startTime,
}: {
  startTime: string;
}) => {
  return {
    start_time: startTime,
    page_size: 20,
    page: 1,
    name: '',
    sort: 'ASC',
  } as GlobalFilters;
};
