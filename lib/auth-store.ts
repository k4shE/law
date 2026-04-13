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
  setAuth: (user: AuthUser, token: string, refreshToken?: string) => void;
  clearAuth: () => void;
  rehydrate: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,

  setAuth: (user, accessToken, refreshToken) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("access_token", accessToken);
      localStorage.setItem("auth_user", JSON.stringify(user));
      if (refreshToken) localStorage.setItem("refresh_token", refreshToken);
    }
    set({ user, accessToken });
  },

  clearAuth: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("auth_user");
    }
    set({ user: null, accessToken: null });
  },

  rehydrate: () => {
    if (typeof window === "undefined") return;
    const token = localStorage.getItem("access_token");
    const raw   = localStorage.getItem("auth_user");
    if (token && raw) {
      try {
        const user = JSON.parse(raw) as AuthUser;
        set({ user, accessToken: token });
      } catch {
        localStorage.removeItem("access_token");
        localStorage.removeItem("auth_user");
      }
    }
  },
}));
