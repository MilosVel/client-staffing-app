import { compareAsc, parseISO } from 'date-fns';

import type { IDateChargeMap } from '@/api/clients/dto/shifts-dto';

type Charge = {
  date: string;
  hourlyRate: number;
  isSpecial: boolean;
  parsedDate: Date;
};

type ChargeGroup = {
  hourlyRate: number;
  isSpecial: boolean;
  dates: string[];
  startDate: string;
};

type ChargeDescription = {
  type: 'future_regular' | 'special_dates' | 'future_special';
  sentence: string;
};

export type ProcessedChargeData = {
  currentHourlyRate: number | undefined;
  descriptions: ChargeDescription[];
};

const parseAndSortCharges = (dateChargeMap: IDateChargeMap): Charge[] => {
  return Object.entries(dateChargeMap)
    .map(([date, charge]) => ({
      date,
      hourlyRate: charge.hourly_charge,
      isSpecial: charge.price_type.toLowerCase().includes('special'),
      parsedDate: parseISO(date), // Parse once, reuse everywhere
    }))
    .toSorted((a, b) => compareAsc(a.parsedDate, b.parsedDate));
};

const groupChargesByRate = (charges: Charge[]): ChargeGroup[] => {
  const groups = new Map<string, ChargeGroup>();

  for (const charge of charges) {
    const groupKey = `${charge.hourlyRate}`;

    if (!groups.has(groupKey)) {
      groups.set(groupKey, {
        hourlyRate: charge.hourlyRate,
        isSpecial: charge.isSpecial,
        dates: [],
        startDate: charge.date,
      });
    }

    const group = groups.get(groupKey);
    if (group) {
      group.dates.push(charge.date);
      if (charge.isSpecial) {
        group.isSpecial = true;
      }
    }
  }

  return Array.from(groups.values()).toSorted((a, b) =>
    compareAsc(parseISO(a.startDate), parseISO(b.startDate)),
  );
};

const isLongSpecialPeriod = (dates: string[]): boolean => {
  return dates.length > 2;
};

const formatDateRange = (dates: string[]): string => {
  return dates.length === 1
    ? dates[0]
    : `${dates[0]} to ${dates[dates.length - 1]}`;
};

const createChargeSentence = (group: ChargeGroup): ChargeDescription => {
  const rate = `$${group.hourlyRate.toFixed(2)}/h`;

  if (group.isSpecial) {
    if (isLongSpecialPeriod(group.dates)) {
      return {
        type: 'special_dates',
        sentence: `Dates ${formatDateRange(group.dates)} are special dates and will be charged ${rate}`,
      };
    } else {
      return {
        type: 'future_special',
        sentence: `Special Charge ${rate} will be applied after ${group.startDate}`,
      };
    }
  } else {
    return {
      type: 'future_regular',
      sentence: `Charge ${rate} will be applied after ${group.startDate}`,
    };
  }
};

export function processSingleShiftChargeData(
  chargeData:
    | Record<string, { hourly_charge: number; price_type: string }>
    | undefined,
): ProcessedChargeData {
  if (!chargeData || Object.keys(chargeData).length === 0) {
    return {
      currentHourlyRate: undefined,
      descriptions: [],
    };
  }

  const firstPositionCharge = Object.values(chargeData)[0];

  return {
    currentHourlyRate: firstPositionCharge?.hourly_charge,
    descriptions: [],
  };
}

function sortChargeGroups(groups: ChargeGroup[]): ChargeGroup[] {
  return groups.toSorted((a, b) => {
    if (a.isSpecial !== b.isSpecial) {
      return Number(a.isSpecial) - Number(b.isSpecial);
    }

    const aDate = parseISO(a.startDate || a.dates[0]);
    const bDate = parseISO(b.startDate || b.dates[0]);
    return compareAsc(aDate, bDate);
  });
}

export function processChargeData(
  dateChargeMap: IDateChargeMap | undefined,
): ProcessedChargeData {
  if (!dateChargeMap || Object.keys(dateChargeMap).length === 0) {
    return {
      currentHourlyRate: undefined,
      descriptions: [],
    };
  }

  const charges = parseAndSortCharges(dateChargeMap);
  const groups = groupChargesByRate(charges);

  const currentGroup = groups.find((group) => !group.isSpecial) || groups[0];

  const futureGroups = sortChargeGroups(
    groups.filter((group) => group !== currentGroup),
  );

  return {
    currentHourlyRate: currentGroup?.hourlyRate,
    descriptions: futureGroups.map(createChargeSentence),
  };
}
