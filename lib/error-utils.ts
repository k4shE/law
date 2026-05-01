import axios from "axios";

export function isForbiddenError(error: unknown): boolean {
  return axios.isAxiosError(error) && error.response?.status === 403;
}

export function getApiErrorMessage(error: unknown): string | null {
  if (!axios.isAxiosError(error)) return null;
  const data = error.response?.data as { message?: string | string[] } | undefined;
  if (!data?.message) return null;
  return Array.isArray(data.message) ? data.message.join("; ") : data.message;
}
