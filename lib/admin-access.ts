import type { Action, AuthUser, UserRole } from "./auth-store";

export function can(user: AuthUser | null, module: string, action: Action): boolean {
  if (!user) return false;
  return user.permissions.includes(`${module}:${action}`);
}

export function canSeeModule(user: AuthUser | null, module: string): boolean {
  if (!user) return false;
  return user.modules.includes(module);
}

export function isSysadmin(user: AuthUser | null): boolean {
  return user?.role === "sysadmin";
}

export function isOrgScoped(user: AuthUser | null): boolean {
  return user?.rule?.scope === "org";
}

export function isReadOnly(user: AuthUser | null): boolean {
  if (!user) return true;
  const acts = user.rule?.actions ?? [];
  return acts.length === 1 && acts[0] === "read";
}

export const ROLE_LABEL: Record<UserRole, string> = {
  sysadmin:  "Системийн админ",
  org_admin: "Админ",
  user:      "Хэрэглэгч",
  inspector: "Хяналт шалгагч",
};
