import apiClient from "@/lib/api-client";

export interface ViolationRecord {
  id: string;
  inspectedOrg: string;
  orgId: string;
  offenderPosition: string;
  offenderName: string;
  summary: string;
  amount: number;
  violatedLaw: string;
  article: string;
  orgComment: string;
  proposedAction: string;
  teamComment: string;
  inspectionId?: string;
  year: number;
  organization?: { id: string; name: string; code: string };
}

interface ApiViolation {
  id: string;
  orgId: string;
  offenderPosition: string;
  offenderName: string;
  summary: string;
  amount: number;
  violatedLaw: string;
  article: string;
  orgComment: string;
  proposedAction: string;
  teamComment: string;
  inspectionId?: string;
  year: number;
  organization?: { id: string; name: string; code: string };
}

function toRecord(api: ApiViolation): ViolationRecord {
  return {
    ...api,
    inspectedOrg: api.organization?.name ?? api.orgId,
  };
}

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
  page: number;
  pageSize: number;
}

export async function listViolations(filters: ViolationFilters = {}): Promise<ViolationListResult> {
  const params: Record<string, string> = {};
  if (filters.year)     params.year     = String(filters.year);
  if (filters.orgId)    params.orgId    = filters.orgId;
  if (filters.search)   params.search   = filters.search;
  if (filters.page)     params.page     = String(filters.page);
  if (filters.pageSize) params.pageSize = String(filters.pageSize);

  const { data } = await apiClient.get<{ items: ApiViolation[]; total: number; page: number; pageSize: number }>(
    "/violations", { params }
  );
  return { ...data, items: data.items.map(toRecord) };
}

export async function getViolation(id: string): Promise<ViolationRecord | null> {
  const { data } = await apiClient.get<ApiViolation>(`/violations/${id}`);
  return toRecord(data);
}

export async function createViolation(
  dto: Omit<ViolationRecord, "id" | "inspectedOrg" | "organization">
): Promise<ViolationRecord> {
  const { data } = await apiClient.post<ApiViolation>("/violations", dto);
  return toRecord(data);
}

export async function updateViolation(
  id: string,
  dto: Partial<Omit<ViolationRecord, "inspectedOrg" | "organization">>
): Promise<ViolationRecord> {
  const { data } = await apiClient.patch<ApiViolation>(`/violations/${id}`, dto);
  return toRecord(data);
}

export async function deleteViolation(id: string): Promise<void> {
  await apiClient.delete(`/violations/${id}`);
}
