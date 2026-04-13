/**
 * Resolves the public-facing origin URL of this application.
 * Used for building absolute URLs (e.g. OAuth redirect URIs).
 */
export function getPublicOrigin(): string {
  return process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3001";
}
