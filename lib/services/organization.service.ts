import { MOCK_ORGANIZATIONS } from "@/lib/mock/organizations";
import type { Organization } from "@/components/organization/OrganizationList";

export interface OrgFilters {
  search?: string;
  active?: boolean;
}

export async function listOrganizations(filters: OrgFilters = {}): Promise<Organization[]> {
  let items = [...MOCK_ORGANIZATIONS];
  if (filters.active !== undefined) items = items.filter((o) => o.active === filters.active);
  if (filters.search) {
    const s = filters.search.toLowerCase();
    items = items.filter((o) => o.name.toLowerCase().includes(s) || o.code.toLowerCase().includes(s));
  }
  return items;
}

export async function getOrganization(id: string): Promise<Organization | null> {
  return MOCK_ORGANIZATIONS.find((o) => o.id === id) ?? null;
}

export async function createOrganization(data: Omit<Organization, "id">): Promise<Organization> {
  const org: Organization = { ...data, id: String(Date.now()) };
  MOCK_ORGANIZATIONS.push(org);
  return org;
}

export async function updateOrganization(id: string, data: Partial<Organization>): Promise<Organization> {
  const idx = MOCK_ORGANIZATIONS.findIndex((o) => o.id === id);
  if (idx === -1) throw new Error("Organization not found");
  MOCK_ORGANIZATIONS[idx] = { ...MOCK_ORGANIZATIONS[idx], ...data };
  return MOCK_ORGANIZATIONS[idx];
}

export async function deleteOrganization(id: string): Promise<void> {
  const idx = MOCK_ORGANIZATIONS.findIndex((o) => o.id === id);
  if (idx !== -1) MOCK_ORGANIZATIONS.splice(idx, 1);
}
