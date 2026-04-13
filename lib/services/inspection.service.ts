import { MOCK_INSPECTIONS, type InspectionRecord } from "@/lib/mock/inspections";

export type { InspectionRecord };

export interface InspectionFilters {
  year?: number;
  orgId?: string;
  type?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface InspectionListResult {
  items: InspectionRecord[];
  total: number;
}

export async function listInspections(
  filters: InspectionFilters = {}
): Promise<InspectionListResult> {
  let items = [...MOCK_INSPECTIONS];

  if (filters.year)  items = items.filter((i) => i.year === filters.year);
  if (filters.orgId) items = items.filter((i) => i.orgId === filters.orgId);
  if (filters.type)  items = items.filter((i) => i.type === filters.type);
  if (filters.search) {
    const s = filters.search.toLowerCase();
    items = items.filter(
      (i) =>
        i.inspectedOrg.toLowerCase().includes(s) ||
        i.subject.toLowerCase().includes(s) ||
        i.teamLeader.toLowerCase().includes(s)
    );
  }

  const total = items.length;
  const page = filters.page ?? 1;
  const pageSize = filters.pageSize ?? 20;
  return { items: items.slice((page - 1) * pageSize, page * pageSize), total };
}

export async function getInspection(id: string): Promise<InspectionRecord | null> {
  return MOCK_INSPECTIONS.find((i) => i.id === id) ?? null;
}

export async function createInspection(
  data: Omit<InspectionRecord, "id">
): Promise<InspectionRecord> {
  const ins: InspectionRecord = { ...data, id: `ins-${Date.now()}` };
  MOCK_INSPECTIONS.push(ins);
  return ins;
}

export async function updateInspection(
  id: string,
  data: Partial<InspectionRecord>
): Promise<InspectionRecord> {
  const idx = MOCK_INSPECTIONS.findIndex((i) => i.id === id);
  if (idx === -1) throw new Error("Inspection not found");
  MOCK_INSPECTIONS[idx] = { ...MOCK_INSPECTIONS[idx], ...data };
  return MOCK_INSPECTIONS[idx];
}

export async function deleteInspection(id: string): Promise<void> {
  const idx = MOCK_INSPECTIONS.findIndex((i) => i.id === id);
  if (idx !== -1) MOCK_INSPECTIONS.splice(idx, 1);
}
