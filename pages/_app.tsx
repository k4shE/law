import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Sidebar from "@/components/common/Sidebar";
import Header from "@/components/common/Header";
import Forbidden from "@/components/common/Forbidden";
import { useThemeStore } from "@/lib/theme-store";
import { useIsMobile } from "@/lib/useMediaQuery";
import { useAuthStore } from "@/lib/auth-store";
import { canSeeModule } from "@/lib/admin-access";
import { moduleForPath } from "@/lib/nav-modules";
import "@/styles/globals.css";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: 1 } },
});

const NO_LAYOUT = new Set([
  "/login",
  "/register",
  "/logged-out",
  "/forbidden",
  "/callback",
  "/forgot-password",
  "/reset-password",
]);

export default function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const showLayout = !NO_LAYOUT.has(router.pathname);
  const [animKey, setAnimKey] = useState(0);
  const isMobile = useIsMobile();
  // Desktop: persistent sidebar that toggles between expanded/collapsed.
  // Mobile: drawer that's hidden by default and slides in on demand.
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const theme = useThemeStore((s) => s.theme);
  const user = useAuthStore((s) => s.user);
  // First-line module gate: if the route is module-gated and the user lacks
  // that module, swap the page content for the forbidden message in place of
  // calling the API (which would 403 and show a misleading empty state).
  // The user is null during the initial render before withAuth rehydrates;
  // in that case we let the page render — withAuth itself returns null until
  // rehydration completes, so no real content leaks.
  const requiredModule = moduleForPath(router.pathname);
  const blocked = !!user && !!requiredModule && !canSeeModule(user, requiredModule);

  // When viewport flips to mobile, hide the drawer; when it flips back to
  // desktop, restore the expanded sidebar so the user lands on something usable.
  useEffect(() => {
    setSidebarOpen(!isMobile);
  }, [isMobile]);

  useEffect(() => {
    const done = () => setAnimKey((k) => k + 1);
    router.events.on("routeChangeComplete", done);
    return () => router.events.off("routeChangeComplete", done);
  }, [router.events]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  if (!showLayout) {
    return (
      <QueryClientProvider client={queryClient}>
        <Component {...pageProps} />
      </QueryClientProvider>
    );
  }

  // Desktop: content shifts right by the sidebar width. Mobile: sidebar is an
  // overlay drawer, so the main column always starts at the left edge.
  const contentMargin = isMobile ? 0 : sidebarOpen ? 220 : 62;

  return (
    <QueryClientProvider client={queryClient}>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen((o) => !o)} />
        <div
          style={{
            marginLeft: contentMargin,
            transition: "margin-left 200ms",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            minHeight: "100vh",
            minWidth: 0,
            overflow: "hidden",
          }}
        >
          <Header
            showMenuButton={isMobile}
            onMenuClick={() => setSidebarOpen((o) => !o)}
          />
          <main
            style={{
              flex: 1,
              overflowY: "auto",
              backgroundColor: "var(--bg)",
              padding: isMobile ? "14px 12px 28px" : "22px 24px 40px",
            }}
          >
            <div
              key={animKey}
              className="page-enter"
              style={{ width: "100%" }}
            >
              {blocked ? <Forbidden /> : <Component {...pageProps} />}
            </div>
          </main>
        </div>
      </div>
    </QueryClientProvider>
  );
}
