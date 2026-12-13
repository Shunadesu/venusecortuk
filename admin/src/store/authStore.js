import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const ADMIN_TOKEN_KEY = 'adminToken';

export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      user: null,
      setAuth: (token, user) => {
        if (token) localStorage.setItem(ADMIN_TOKEN_KEY, token);
        set({ token, user });
      },
      logout: () => {
        localStorage.removeItem(ADMIN_TOKEN_KEY);
        set({ token: null, user: null });
      },
    }),
    {
      name: 'admin-auth',
      partialize: (state) => ({ token: state.token, user: state.user }),
      onRehydrateStorage: () => (state) => {
        if (state?.token) localStorage.setItem(ADMIN_TOKEN_KEY, state.token);
      },
    }
  )
);
