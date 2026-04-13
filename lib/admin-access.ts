import type { UserRole } from "./auth-store";

const ROLE_HIERARCHY: Record<UserRole, number> = {
  admin: 3,
  inspector: 2,
  viewer: 1,
};

export function hasRole(userRole: UserRole, required: UserRole): boolean {
  return ROLE_HIERARCHY[userRole] >= ROLE_HIERARCHY[required];
}

export function isAdmin(role: UserRole): boolean {
  return role === "admin";
}

export function canEdit(role: UserRole): boolean {
  return hasRole(role, "inspector");
}
