import type { Identity } from "@icp-sdk/core/agent";
import type { Principal } from "@icp-sdk/core/principal";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  isAuthenticated: boolean;
  principal: string | null;
  identity: Identity | null;
  setAuth: (principal: Principal, identity: Identity) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      principal: null,
      identity: null,
      setAuth: (principal, identity) =>
        set({
          isAuthenticated: true,
          principal: principal.toString(),
          identity,
        }),
      clearAuth: () =>
        set({ isAuthenticated: false, principal: null, identity: null }),
    }),
    {
      name: "auratracker-auth",
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        principal: state.principal,
      }),
    },
  ),
);
