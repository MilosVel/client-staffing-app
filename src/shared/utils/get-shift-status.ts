import {
  SHIFT_STATE,
  SHIFT_STATUS_TEXT,
  type ShiftState,
  type ShiftStatusText,
} from '@/shared/constants';

type ShiftStateConfig = {
  status: ShiftStatusText | 'Unknown State';
  states: Set<ShiftState>;
  border: string;
  text: string;
  bg: string;
};

const SHIFT_STATE_CONFIG: Record<string, ShiftStateConfig> = {
  ASSIGNED_STATES: {
    status: SHIFT_STATUS_TEXT.ASSIGNED,
    states: new Set([SHIFT_STATE.ASSIGNED]),
    border: 'border-[oklch(var(--shift-assigned-border))]',
    text: 'text-[oklch(var(--shift-assigned-text))]',
    bg: 'bg-[oklch(var(--shift-assigned-bg))]',
  },
  ACCEPTED_STATES: {
    status: SHIFT_STATUS_TEXT.ACCEPTED,
    states: new Set([SHIFT_STATE.ACCEPTED]),
    border: 'border-[oklch(var(--shift-accepted-border))]',
    text: 'text-[oklch(var(--shift-accepted-text))]',
    bg: 'bg-[oklch(var(--shift-accepted-bg))]',
  },
  IN_PROGRESS_STATES: {
    status: SHIFT_STATUS_TEXT.IN_PROGRESS,
    states: new Set([SHIFT_STATE.IN_PROGRESS, SHIFT_STATE.ON_BREAK]),
    border: 'border-[oklch(var(--shift-in-progress-border))]',
    text: 'text-[oklch(var(--shift-in-progress-text))]',
    bg: 'bg-[oklch(var(--shift-in-progress-bg))]',
  },
  COMPLETED_STATES: {
    status: SHIFT_STATUS_TEXT.COMPLETED,
    states: new Set([
      SHIFT_STATE.COMPLETED,
      SHIFT_STATE.REVIEW_APPROVED,
      SHIFT_STATE.REVIEW_DECLINED,
      SHIFT_STATE.ARCHIVED,
    ]),
    border: 'border-[oklch(var(--shift-completed-border))]',
    text: 'text-[oklch(var(--shift-completed-text))]',
    bg: 'bg-[oklch(var(--shift-completed-bg))]',
  },
  PENDING_REQUEST_STATES: {
    status: SHIFT_STATUS_TEXT.PENDING_REQUEST,
    states: new Set([SHIFT_STATE.IN_REVIEW]),
    border: 'border-[oklch(var(--shift-in-review-border))]',
    text: 'text-[oklch(var(--shift-in-review-text))]',
    bg: 'bg-[oklch(var(--shift-in-review-bg))]',
  },
  OPEN_SHIFT_STATES: {
    status: SHIFT_STATUS_TEXT.OPEN_SHIFT,
    states: new Set([SHIFT_STATE.OPEN]),
    border: 'border-[oklch(var(--shift-open-border))]',
    text: 'text-[oklch(var(--shift-open-text))]',
    bg: 'bg-[oklch(var(--shift-open-bg))]',
  },
  DRAFT_SHIFT_STATES: {
    status: SHIFT_STATUS_TEXT.DRAFT,
    states: new Set([SHIFT_STATE.DRAFT_OPEN, SHIFT_STATE.DRAFT_ASSIGNED]),
    border: 'border-[oklch(var(--shift-draft-border))]',
    text: 'text-[oklch(var(--shift-draft-text))]',
    bg: 'bg-[oklch(var(--shift-draft-bg))]',
  },
  CANCELED_SHIFT_STATES: {
    status: SHIFT_STATUS_TEXT.CANCELED,
    states: new Set([SHIFT_STATE.CANCELED]),
    border: 'border-[oklch(var(--shift-canceled-border))]',
    text: 'text-[oklch(var(--shift-canceled-text))]',
    bg: 'bg-[oklch(var(--shift-canceled-bg))]',
  },
  DELETED_SHIFT_STATES: {
    status: SHIFT_STATUS_TEXT.DELETED,
    states: new Set([SHIFT_STATE.DELETED]),
    border: 'border-[oklch(var(--shift-deleted-border))]',
    text: 'text-[oklch(var(--shift-deleted-text))]',
    bg: 'bg-[oklch(var(--shift-deleted-bg))]',
  },
  CANCEL_REQUESTED_STATES: {
    status: SHIFT_STATUS_TEXT.CANCEL_REQUESTED,
    states: new Set([SHIFT_STATE.CANCEL_REQUESTED]),
    border: 'border-[oklch(var(--shift-cancel-requested-border))]',
    text: 'text-[oklch(var(--shift-cancel-requested-text))]',
    bg: 'bg-[oklch(var(--shift-cancel-requested-bg))]',
  },
};

function getShiftStateGroup(state: ShiftState) {
  return Object.values(SHIFT_STATE_CONFIG).find((group) =>
    group.states.has(state),
  );
}

export function getShiftStatus(state: string) {
  const group = getShiftStateGroup(state as ShiftState);

  return group?.status || 'Unknown State';
}

export function getShiftCardStyle(state: string) {
  const group = getShiftStateGroup(state as ShiftState);

  return {
    text: group?.text || 'text-neutral-900 dark:text-neutral-400',
    border: group?.border || 'border-neutral-900 dark:border-neutral-500',
    bg: group?.border || 'bg-neutral-100/60 dark:bg-neutral-900',
  };
}
