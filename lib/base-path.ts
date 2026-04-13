/**
 * Resolves the base URL path for internal API calls.
 * Reads from NEXT_PUBLIC_API_BASE_URL, falling back to a local default.
 */
export function getBasePath(): string {
  return process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api";
}
