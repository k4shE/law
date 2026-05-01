import apiClient from "@/lib/api-client";

export interface AuditLogEntry {
  id: string;
  userId: string | null;
  username: string | null;
  userFullName: string | null;
  action: string;
  resource: string;
  resourceId: string | null;
  detail: string | null;
  ip: string | null;
  createdAt: string;
}

export interface AuditLogPage {
  items: AuditLogEntry[];
  total: number;
  page: number;
  pageSize: number;
}

export interface AuditLogFilters {
  action?: string;
  resource?: string;
  userId?: string;
  from?: string;
  to?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

export async function listAuditLogs(filters: AuditLogFilters = {}): Promise<AuditLogPage> {
  const params: Record<string, string> = {};
  if (filters.action)   params.action = filters.action;
  if (filters.resource) params.resource = filters.resource;
  if (filters.userId)   params.userId = filters.userId;
  if (filters.from)     params.from = filters.from;
  if (filters.to)       params.to = filters.to;
  if (filters.search)   params.search = filters.search;
  if (filters.page)     params.page = String(filters.page);
  if (filters.pageSize) params.pageSize = String(filters.pageSize);
  const { data } = await apiClient.get<AuditLogPage>("/audit-logs", { params });
  return data;
}
