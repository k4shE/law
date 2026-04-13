import apiClient from "@/lib/api-client";

export interface InspectionRecord {
  id: string;
  inspectedOrg: string;
  orgId: string;
  type: "planned" | "unplanned" | "preventive" | "performance";
  subject: string;
  startDate: string;
  endDate: string;
  teamLeader: string;
  members: string[];
  secretary: string;
  violationCount: number;
  violationAmount: number;
  resolution: string;
  year: number;
  organization?: { id: string; name: string; code: string };
}

// Shape returned by the backend (orgId is in organization.id)
interface ApiInspection {
  id: string;
  orgId: string;
  type: string;
  subject: string;
  startDate: string;
  endDate: string;
  teamLeader: string;
  members: string[];
  secretary: string;
  violationCount: number;
  violationAmount: number;
  resolution: string;
  year: number;
  organization?: { id: string; name: string; code: string };
}

function toRecord(api: ApiInspection): InspectionRecord {
  return {
    ...api,
    inspectedOrg: api.organization?.name ?? api.orgId,
    type: api.type as InspectionRecord["type"],
  };
}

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
  page: number;
  pageSize: number;
}

export async function listInspections(filters: InspectionFilters = {}): Promise<InspectionListResult> {
  const params: Record<string, string> = {};
  if (filters.year)     params.year     = String(filters.year);
  if (filters.orgId)    params.orgId    = filters.orgId;
  if (filters.type)     params.type     = filters.type;
  if (filters.search)   params.search   = filters.search;
  if (filters.page)     params.page     = String(filters.page);
  if (filters.pageSize) params.pageSize = String(filters.pageSize);

  const { data } = await apiClient.get<{ items: ApiInspection[]; total: number; page: number; pageSize: number }>(
    "/inspections", { params }
  );
  return { ...data, items: data.items.map(toRecord) };
}

export async function getInspection(id: string): Promise<InspectionRecord | null> {
  const { data } = await apiClient.get<ApiInspection>(`/inspections/${id}`);
  return toRecord(data);
}

export async function createInspection(
  dto: Omit<InspectionRecord, "id" | "inspectedOrg" | "organization">
): Promise<InspectionRecord> {
  const { data } = await apiClient.post<ApiInspection>("/inspections", dto);
  return toRecord(data);
}

export async function updateInspection(
  id: string,
  dto: Partial<Omit<InspectionRecord, "inspectedOrg" | "organization">>
): Promise<InspectionRecord> {
  const { data } = await apiClient.patch<ApiInspection>(`/inspections/${id}`, dto);
  return toRecord(data);
}

export async function deleteInspection(id: string): Promise<void> {
  await apiClient.delete(`/inspections/${id}`);
}
