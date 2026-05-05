import axios from "axios";
import { getBasePath } from "./base-path";
import { useAuthStore } from "./auth-store";

const apiClient = axios.create({
  baseURL: getBasePath(),
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const url = config.url ?? "";
    const isPublicAuth = url.startsWith("/auth/login") || url.startsWith("/auth/register") || url.startsWith("/auth/refresh");
    if (!isPublicAuth) {
      const token = localStorage.getItem("access_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
  }
  return config;
});

// Debounce permission re-fetches so a burst of 403s (e.g. parallel queries on a
// page the user just lost access to) only triggers one /permissions/me call.
let lastPermRefresh = 0;
async function refreshPermissionsFromServer() {
  const now = Date.now();
  if (now - lastPermRefresh < 5000) return;
  lastPermRefresh = now;
  try {
    const { data } = await apiClient.get("/permissions/me");
    const state = useAuthStore.getState();
    if (state.user) state.setUser({ ...state.user, ...data });
  } catch {
    // ignore — if /permissions/me itself fails we let other handlers (401)
    // deal with it. Worst case the user keeps stale perms until next nav.
  }
}

apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    if (typeof window === "undefined") return Promise.reject(error);
    const url: string = error.config?.url ?? "";
    const isAuthEndpoint = url.startsWith("/auth/");
    const isPermsMe = url.startsWith("/permissions/me");
    const status = error.response?.status;

    // 401 → token invalid/expired. Send the user to the logged-out screen so
    // they can re-authenticate. Skip on auth endpoints (login itself 401s on
    // bad creds and the form should surface that, not redirect).
    if (status === 401 && !isAuthEndpoint) {
      window.location.href = "/logged-out";
      return Promise.reject(error);
    }

    // 403 → authenticated but not allowed. Could mean permissions were revoked
    // mid-session. Refresh from the server so the _app.tsx route guard can
    // swap to <Forbidden /> on the next render if the module is now gone.
    // Do NOT redirect/log out — the original error still propagates so the
    // caller can show its own inline error UI for action-level denials.
    if (status === 403 && !isAuthEndpoint && !isPermsMe) {
      void refreshPermissionsFromServer();
    }

    return Promise.reject(error);
  }
);

export default apiClient;
