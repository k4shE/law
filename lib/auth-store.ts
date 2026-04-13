import { create } from "zustand";

export type UserRole = "admin" | "inspector" | "viewer";

export interface AuthUser {
  id: string;
  username: string;
  fullName: string;
  role: UserRole;
  organizationId: string;
}

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  setAuth: (user: AuthUser, token: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  setAuth: (user, accessToken) => set({ user, accessToken }),
  clearAuth: () => set({ user: null, accessToken: null }),
}));
