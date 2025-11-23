import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { useShallow } from 'zustand/shallow';

import { STORE_KEYS } from '@/shared/constants';
import {
  STAFFING_REQUEST_STORE_INITIAL_STATE,
  type StaffingRequestStore,
} from '@/store/staffing-request/initial-state';

export { STAFFING_REQUEST_ACTIVE_STEP } from './initial-state';
export type { StaffingRequestActiveStep } from './initial-state';

const useStaffingRequestStore = create(
  devtools(
    persist<StaffingRequestStore>(
      (set) => ({
        ...STAFFING_REQUEST_STORE_INITIAL_STATE,
        actions: {
          handleAddStaffingRequestLocation: (data) => {
            set((state) => ({
              staffingRequestData: {
                ...state.staffingRequestData,
                event_site: {
                  ...state.staffingRequestData.event_site,
                  ...data,
                },
              },
            }));
          },
          handleAddOnsiteContacts: (data) => {
            set((state) => ({
              staffingRequestData: {
                ...state.staffingRequestData,
                event_site: {
                  ...state.staffingRequestData.event_site,
                  on_site_contacts: data.on_site_contacts,
                },
              },
            }));
          },
          handleAddShiftType: (data) => {
            set((state) => ({
              staffingRequestData: {
                ...state.staffingRequestData,
                shift_type: data.shift_type,
              },
            }));
          },
          handleAddStaffingRequestSchedule: (data) => {
            set((state) => ({
              staffingRequestData: {
                ...state.staffingRequestData,
                schedule: data,
              },
            }));
          },
          handleChangeStaffingRequestActiveStep: (activeStep) => {
            set((state) => {
              return {
                staffingRequestData: {
                  ...state.staffingRequestData,
                  step: {
                    ...state.staffingRequestData.step,
                    active: activeStep,
                  },
                },
              };
            });
          },
          handleChangeStaffingRequestCompletedStep: (completedStep) => {
            set((state) => {
              const completedSteps =
                state.staffingRequestData.step.completed.includes(completedStep)
                  ? state.staffingRequestData.step.completed
                  : state.staffingRequestData.step.completed.concat(
                      completedStep,
                    );

              return {
                staffingRequestData: {
                  ...state.staffingRequestData,
                  step: {
                    ...state.staffingRequestData.step,
                    completed: completedSteps,
                  },
                },
              };
            });
          },
          clearStaffingRequestStore: () => {
            set(STAFFING_REQUEST_STORE_INITIAL_STATE);
          },
        },
      }),
      {
        name: STORE_KEYS.STAFFING_REQUEST,
        partialize: ({ actions, ...rest }) => rest as StaffingRequestStore,
      },
    ),
  ),
);

export function useStaffingRequestData() {
  return useStaffingRequestStore(
    useShallow((state) => ({
      staffingRequestData: state.staffingRequestData,
      staffingRequestSteps: state.staffingRequestData.step,
    })),
  );
}

export const clearStaffingRequestStore = () =>
  useStaffingRequestStore.getState().actions.clearStaffingRequestStore();

export function useStaffingRequestActions() {
  return useStaffingRequestStore((state) => state.actions);
}
