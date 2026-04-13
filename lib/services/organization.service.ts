import apiClient from "@/lib/api-client";
import type { Organization } from "@/components/organization/OrganizationList";

export interface OrgFilters {
  search?: string;
  active?: boolean;
}

export async function listOrganizations(filters: OrgFilters = {}): Promise<Organization[]> {
  const params: Record<string, string> = {};
  if (filters.search) params.search = filters.search;
  if (filters.active !== undefined) params.active = String(filters.active);
  const { data } = await apiClient.get<Organization[]>("/organizations", { params });
  return data;
}

export async function getOrganization(id: string): Promise<Organization | null> {
  const { data } = await apiClient.get<Organization>(`/organizations/${id}`);
  return data;
}

export async function createOrganization(dto: Omit<Organization, "id">): Promise<Organization> {
  const { data } = await apiClient.post<Organization>("/organizations", dto);
  return data;
}

export async function updateOrganization(id: string, dto: Partial<Organization>): Promise<Organization> {
  const { data } = await apiClient.patch<Organization>(`/organizations/${id}`, dto);
  return data;
}

export async function deleteOrganization(id: string): Promise<void> {
  await apiClient.delete(`/organizations/${id}`);
}
