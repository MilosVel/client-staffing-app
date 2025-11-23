import type { IApparel } from '@/api/clients/dto/shifts-dto';

export function getCustomApparelSelection(
  selectedApparelIdsSet: Set<number>,
  apparels: IApparel[],
) {
  return apparels.reduce((acc, item) => {
    if (selectedApparelIdsSet.has(item.id)) {
      acc.push(item.name);
    }

    return acc;
  }, [] as string[]);
}
