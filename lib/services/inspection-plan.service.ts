import { MOCK_INSPECTION_PLANS, type InspectionPlanRecord } from "@/lib/mock/inspection-plans";

export type { InspectionPlanRecord };

export interface PlanFilters {
  year?: number;
  orgId?: string;
  category?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface PlanListResult {
  items: InspectionPlanRecord[];
  total: number;
}

export async function listInspectionPlans(filters: PlanFilters = {}): Promise<PlanListResult> {
  let items = [...MOCK_INSPECTION_PLANS];

  if (filters.year)     items = items.filter((p) => p.year === filters.year);
  if (filters.orgId)    items = items.filter((p) => p.orgId === filters.orgId);
  if (filters.category) items = items.filter((p) => p.category === filters.category);
  if (filters.search) {
    const s = filters.search.toLowerCase();
    items = items.filter(
      (p) => p.subject.toLowerCase().includes(s) || p.responsibleUnit.toLowerCase().includes(s)
    );
  }

  const total = items.length;
  const page = filters.page ?? 1;
  const pageSize = filters.pageSize ?? 20;
  return { items: items.slice((page - 1) * pageSize, page * pageSize), total };
}

export async function getInspectionPlan(id: string): Promise<InspectionPlanRecord | null> {
  return MOCK_INSPECTION_PLANS.find((p) => p.id === id) ?? null;
}

export async function createInspectionPlan(
  data: Omit<InspectionPlanRecord, "id">
): Promise<InspectionPlanRecord> {
  const plan: InspectionPlanRecord = { ...data, id: `ip-${Date.now()}` };
  MOCK_INSPECTION_PLANS.push(plan);
  return plan;
}

export async function updateInspectionPlan(
  id: string,
  data: Partial<InspectionPlanRecord>
): Promise<InspectionPlanRecord> {
  const idx = MOCK_INSPECTION_PLANS.findIndex((p) => p.id === id);
  if (idx === -1) throw new Error("Inspection plan not found");
  MOCK_INSPECTION_PLANS[idx] = { ...MOCK_INSPECTION_PLANS[idx], ...data };
  return MOCK_INSPECTION_PLANS[idx];
}

export async function deleteInspectionPlan(id: string): Promise<void> {
  const idx = MOCK_INSPECTION_PLANS.findIndex((p) => p.id === id);
  if (idx !== -1) MOCK_INSPECTION_PLANS.splice(idx, 1);
}
