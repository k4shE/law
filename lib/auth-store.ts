import { create } from "zustand";

export type UserRole = "sysadmin" | "org_admin" | "user" | "inspector";

export type Action = "read" | "create" | "update" | "delete";

export interface RoleRule {
  scope: "all" | "org";
  actions: Action[];
  canManagePermissions: boolean;
  canManageUsersAllOrgs: boolean;
}

export interface AuthUser {
  id: string;
  username: string;
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  fullName: string;
  role: UserRole;
  organizationId: string | null;
  modules: string[];
  permissions: string[];
  rule: RoleRule | null;
}

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  setAuth: (user: AuthUser, token: string, refreshToken?: string) => void;
  setUser: (user: AuthUser) => void;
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

  setUser: (user) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("auth_user", JSON.stringify(user));
    }
    set({ user });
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
