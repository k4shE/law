import apiClient from "@/lib/api-client";

export interface InspectionPlanRecord {
  id: string;
  number: string;
  category: "planned" | "unplanned" | "preventive" | "performance";
  subject: string;
  scope: string;
  startDate: string;
  endDate: string;
  responsibleUnit: string;
  note?: string;
  orgId: string;
  year: number;
  completionPct: number;
  organization?: { id: string; name: string; code: string };
}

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
  page: number;
  pageSize: number;
}

export async function listInspectionPlans(filters: PlanFilters = {}): Promise<PlanListResult> {
  const params: Record<string, string> = {};
  if (filters.year)     params.year     = String(filters.year);
  if (filters.orgId)    params.orgId    = filters.orgId;
  if (filters.category) params.category = filters.category;
  if (filters.search)   params.search   = filters.search;
  if (filters.page)     params.page     = String(filters.page);
  if (filters.pageSize) params.pageSize = String(filters.pageSize);

  const { data } = await apiClient.get<PlanListResult>("/inspection-plans", { params });
  return data;
}

export async function getInspectionPlan(id: string): Promise<InspectionPlanRecord | null> {
  const { data } = await apiClient.get<InspectionPlanRecord>(`/inspection-plans/${id}`);
  return data;
}

export async function createInspectionPlan(
  dto: Omit<InspectionPlanRecord, "id" | "organization">
): Promise<InspectionPlanRecord> {
  const { data } = await apiClient.post<InspectionPlanRecord>("/inspection-plans", dto);
  return data;
}

export async function updateInspectionPlan(
  id: string,
  dto: Partial<InspectionPlanRecord>
): Promise<InspectionPlanRecord> {
  const { data } = await apiClient.patch<InspectionPlanRecord>(`/inspection-plans/${id}`, dto);
  return data;
}

export async function deleteInspectionPlan(id: string): Promise<void> {
  await apiClient.delete(`/inspection-plans/${id}`);
}
