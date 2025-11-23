import type { SelectOption } from '@/types';

export const SHIFT_STATE = {
  OPEN: 'OPEN',
  ASSIGNED: 'ASSIGNED',
  ACCEPTED: 'ACCEPTED',
  IN_PROGRESS: 'IN_PROGRESS',
  ON_BREAK: 'ON_BREAK',
  IN_REVIEW: 'IN_REVIEW',
  COMPLETED: 'COMPLETED',
  REVIEW_APPROVED: 'REVIEW_APPROVED',
  REVIEW_DECLINED: 'REVIEW_DECLINED',
  ARCHIVED: 'ARCHIVED',
  DRAFT_OPEN: 'DRAFT_OPEN',
  DRAFT_ASSIGNED: 'DRAFT_ASSIGNED',
  CANCELED: 'CANCELED',
  DELETED: 'DELETED',
  CANCEL_REQUESTED: 'CANCEL_REQUESTED',
} as const;

export const SHIFT_STATUS_TEXT = {
  ASSIGNED: 'Assigned',
  ACCEPTED: 'Accepted',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  OPEN_SHIFT: 'Open Shift',
  PENDING_REQUEST: 'Pending Request',
  CANCEL_REQUESTED: 'Cancel Requested',
  DRAFT: 'Draft',
  CANCELED: 'Canceled',
  DELETED: 'Deleted',
} as const;

type ShiftStateKeys = keyof typeof SHIFT_STATE;
export type ShiftState = (typeof SHIFT_STATE)[ShiftStateKeys];
export type ShiftStatusText =
  (typeof SHIFT_STATUS_TEXT)[keyof typeof SHIFT_STATUS_TEXT];

export const PARKING_TYPE: SelectOption[] = [
  {
    value: 'FREE',
    label: 'Free parking',
  },
  {
    value: 'NO',
    label: 'No parking',
  },
];

export const SHIFT_LOCATION_TYPE: SelectOption[] = [
  {
    value: 'OUTDOOR',
    label: 'Outdoor shift',
  },
  {
    value: 'INDOOR',
    label: 'Indoor shift',
  },
];

export const SHIFT_TYPE = {
  REGULAR: 'REGULAR',
  SPECIAL: 'SPECIAL',
  TRAINING: 'TRAINING',
} as const;

export const BREAK_TYPE = {
  NO_BREAK: 'NO',
  FIXED: 'FIXED',
  MEASURED: 'MEASURED',
} as const;

export const SHIFT_TYPE_OPTIONS: SelectOption[] = [
  {
    value: SHIFT_TYPE.REGULAR,
    label: 'Regular',
    data: {
      description: `A standard shift with normal pay rates, scheduled breaks, and standard timekeeping rules.`,
    },
  },
  {
    value: SHIFT_TYPE.SPECIAL,
    label: 'Special',
    data: {
      description: `A shift dedicated to new staff training, where hours are tracked exactly without rounding.`,
    },
  },
  {
    value: SHIFT_TYPE.TRAINING,
    label: 'Training',
    data: {
      description: `A shift with customized pay rates or conditions, configured in coordination with your account manager.`,
    },
  },
];
