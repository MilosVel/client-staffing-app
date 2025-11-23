import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { useShallow } from 'zustand/shallow';

import type {
  IManager,
  IOutlet,
  IPermission,
} from '@/api/company/dto/auth-dto';
import { STORE_KEYS } from '@/shared/constants';
import {
  AUTH_STORE_INITIAL_STATE,
  type AuthStore,
} from '@/store/auth/initial-state';

const useAuthStore = create(
  devtools(
    persist<AuthStore>(
      (set) => ({
        ...AUTH_STORE_INITIAL_STATE,
        actions: {
          setOutlet: (outlet: IOutlet) => {
            set(() => ({ outlet }));
          },
          setManager: (response: IManager) => {
            set(() => ({ manager: response }));
          },
          setPermissions: (response: IPermission[]) => {
            set(() => ({ permissions: response }));
          },
          clearAuthStore: () => {
            set(() => AUTH_STORE_INITIAL_STATE);
          },
        },
      }),
      {
        name: STORE_KEYS.AUTH,
        partialize: ({ actions, ...rest }) => rest as AuthStore,
      },
    ),
  ),
);

export const clearAuthStore = () =>
  useAuthStore.getState().actions.clearAuthStore();

export function useAuthData() {
  return useAuthStore(
    useShallow((state) => ({ outlet: state.outlet, manager: state.manager })),
  );
}

export const setPermissions = (permissions: IPermission[]) =>
  useAuthStore.getState().actions.setPermissions(permissions);

export function useAuthActions() {
  return useAuthStore((state) => state.actions);
}
