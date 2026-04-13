import { MOCK_VIOLATIONS, type ViolationRecord } from "@/lib/mock/violations";

export type { ViolationRecord };

export interface ViolationFilters {
  year?: number;
  orgId?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface ViolationListResult {
  items: ViolationRecord[];
  total: number;
}

export async function listViolations(filters: ViolationFilters = {}): Promise<ViolationListResult> {
  let items = [...MOCK_VIOLATIONS];

  if (filters.year)  items = items.filter((v) => v.year === filters.year);
  if (filters.orgId) items = items.filter((v) => v.orgId === filters.orgId);
  if (filters.search) {
    const s = filters.search.toLowerCase();
    items = items.filter(
      (v) =>
        v.inspectedOrg.toLowerCase().includes(s) ||
        v.summary.toLowerCase().includes(s) ||
        v.offenderName.toLowerCase().includes(s)
    );
  }

  const total = items.length;
  const page = filters.page ?? 1;
  const pageSize = filters.pageSize ?? 20;
  return { items: items.slice((page - 1) * pageSize, page * pageSize), total };
}

export async function getViolation(id: string): Promise<ViolationRecord | null> {
  return MOCK_VIOLATIONS.find((v) => v.id === id) ?? null;
}

export async function createViolation(
  data: Omit<ViolationRecord, "id">
): Promise<ViolationRecord> {
  const v: ViolationRecord = { ...data, id: `v-${Date.now()}` };
  MOCK_VIOLATIONS.push(v);
  return v;
}

export async function updateViolation(
  id: string,
  data: Partial<ViolationRecord>
): Promise<ViolationRecord> {
  const idx = MOCK_VIOLATIONS.findIndex((v) => v.id === id);
  if (idx === -1) throw new Error("Violation not found");
  MOCK_VIOLATIONS[idx] = { ...MOCK_VIOLATIONS[idx], ...data };
  return MOCK_VIOLATIONS[idx];
}

export async function deleteViolation(id: string): Promise<void> {
  const idx = MOCK_VIOLATIONS.findIndex((v) => v.id === id);
  if (idx !== -1) MOCK_VIOLATIONS.splice(idx, 1);
}
