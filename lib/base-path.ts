/**
 * Resolves the base URL path for internal API calls.
 *
 * Reads from `NEXT_PUBLIC_API_BASE_URL` (set in `.env.local`). When the env
 * value points at `localhost` but the page is being served to a different
 * host (e.g. someone on the LAN opening `http://192.168.10.7:3001`), swap
 * `localhost` for that visitor's hostname so their browser hits the dev box,
 * not their own machine.
 */
export function getBasePath(): string {
  const envUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8001/api";

  if (typeof window === "undefined") return envUrl;

  try {
    const url = new URL(envUrl);
    const visitorHost = window.location.hostname;
    const apiHost = url.hostname;
    const isLoopback = (h: string) => h === "localhost" || h === "127.0.0.1" || h === "::1";

    // Visitor is on a different host than where the env points → rewrite.
    // Common case: env is "localhost" but visitor is on a LAN IP.
    if (isLoopback(apiHost) && !isLoopback(visitorHost)) {
      url.hostname = visitorHost;
      return url.toString().replace(/\/$/, "");
    }
    return envUrl;
  } catch {
    return envUrl;
  }
}
