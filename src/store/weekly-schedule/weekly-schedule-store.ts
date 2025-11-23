import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { useShallow } from 'zustand/shallow';

import { STORE_KEYS } from '@/shared/constants';
import {
  WEEKLY_SCHEDULE_INITIAL_STATE,
  type WeeklyScheduleStore,
} from '@/store/weekly-schedule/initial-state';

const useWeeklyScheduleStore = create(
  devtools<WeeklyScheduleStore>(
    (set) => ({
      ...WEEKLY_SCHEDULE_INITIAL_STATE,
      actions: {
        handleSetAddShiftData: (addShiftData) => {
          set(() => ({ addShiftData }));
        },
        handleSetAddOpenShiftData: (addOpenShiftData) => {
          set(() => ({ addOpenShiftData }));
        },
        handleSetOpenShiftDetails: (openShiftDetails) => {
          set(() => ({ openShiftDetails }));
        },
        handleSetShiftDetails: (shiftDetails) => {
          set(() => ({ shiftDetails }));
        },
        handleSetUpdateShiftData: (updateShiftData) => {
          set(() => ({ updateShiftData }));
        },
        handleApplyBreak: (applyBreakData) => {
          set(() => ({ applyBreakData }));
        },
        handleToggleModal: (modalType) => {
          set((state) => ({
            isShiftModalOpen: !state.isShiftModalOpen,
            modalType,
          }));
        },
        clearWeeklyScheduleStore: () => {
          set(WEEKLY_SCHEDULE_INITIAL_STATE);
        },
      },
    }),
    { name: STORE_KEYS.WEEKLY_SCHEDULE },
  ),
);

export function useWeeklyScheduleData() {
  return useWeeklyScheduleStore(
    useShallow(({ actions, ...rest }) => ({ ...rest })),
  );
}

export const clearWeeklyScheduleStore = () =>
  useWeeklyScheduleStore.getState().actions.clearWeeklyScheduleStore();

export function useWeeklyScheduleActions() {
  return useWeeklyScheduleStore((state) => state.actions);
}
