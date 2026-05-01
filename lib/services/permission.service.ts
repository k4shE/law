import apiClient from "@/lib/api-client";
import type { AuthUser } from "@/lib/auth-store";

export interface Role {
  code: string;
  label: string;
  description: string | null;
  isSystem: boolean;
  sortOrder: number;
}

export interface Module {
  code: string;
  label: string;
  sortOrder: number;
}

export interface RoleModule {
  roleCode: string;
  moduleCode: string;
}

export async function listRoles(): Promise<Role[]> {
  const { data } = await apiClient.get<Role[]>("/permissions/roles");
  return data;
}

export async function listModules(): Promise<Module[]> {
  const { data } = await apiClient.get<Module[]>("/permissions/modules");
  return data;
}

export async function listMatrix(): Promise<RoleModule[]> {
  const { data } = await apiClient.get<RoleModule[]>("/permissions/matrix");
  return data;
}

export async function setMatrixCell(
  roleCode: string,
  moduleCode: string,
  granted: boolean,
): Promise<void> {
  await apiClient.patch("/permissions/matrix", { roleCode, moduleCode, granted });
}

export async function getMyPermissions(): Promise<Pick<AuthUser, "role" | "modules" | "permissions" | "rule">> {
  const { data } = await apiClient.get("/permissions/me");
  return data;
}
