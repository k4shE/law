import apiClient from "../api-client";

export type EntityType = "inspection-plan" | "inspection" | "violation" | "organization";

export interface Attachment {
  id: string;
  originalName: string;
  mimetype: string;
  size: number;
  createdAt: string;
  url: string;
}

const API_ORIGIN = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5238/api/v1")
  .replace(/\/api\/v\d+.*$/, "");

export function fileUrl(path: string): string {
  return `${API_ORIGIN}${path}`;
}

export async function listAttachments(entityId: string, entityType: EntityType): Promise<Attachment[]> {
  const { data } = await apiClient.get<Attachment[]>("/attachments", {
    params: { entityId, entityType },
  });
  return data;
}

export async function uploadAttachment(entityId: string, entityType: EntityType, file: File): Promise<Attachment> {
  const form = new FormData();
  form.append("entityId", entityId);
  form.append("entityType", entityType);
  form.append("file", file);
  const { data } = await apiClient.post<Attachment>("/attachments", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function deleteAttachment(id: string): Promise<void> {
  await apiClient.delete(`/attachments/${id}`);
}

export async function uploadAll(entityId: string, entityType: EntityType, files: File[]): Promise<void> {
  await Promise.all(files.map((f) => uploadAttachment(entityId, entityType, f)));
}
