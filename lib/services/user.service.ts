import apiClient from "@/lib/api-client";

export interface UserOrganization {
  id: string;
  name: string;
  code: string;
}

export interface UserRecord {
  id: string;
  username: string;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  fullName: string;
  role: string;
  organizationId: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  organization?: UserOrganization | null;
}

export interface UserListFilters {
  search?: string;
}

export interface CreateUserPayload {
  username: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  email?: string;
  password: string;
  role: string;
  organizationId?: string;
  active?: boolean;
}

export type UpdateUserPayload = Partial<CreateUserPayload>;

export async function listUsers(filters: UserListFilters = {}): Promise<UserRecord[]> {
  const params: Record<string, string> = {};
  if (filters.search) params.search = filters.search;
  const { data } = await apiClient.get<UserRecord[]>("/users", { params });
  return data;
}

export async function getUser(id: string): Promise<UserRecord> {
  const { data } = await apiClient.get<UserRecord>(`/users/${id}`);
  return data;
}

export async function createUser(dto: CreateUserPayload): Promise<UserRecord> {
  const { data } = await apiClient.post<UserRecord>("/users", dto);
  return data;
}

export async function updateUser(id: string, dto: UpdateUserPayload): Promise<UserRecord> {
  const { data } = await apiClient.patch<UserRecord>(`/users/${id}`, dto);
  return data;
}

export async function deleteUser(id: string): Promise<void> {
  await apiClient.delete(`/users/${id}`);
}
