import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Sidebar from "@/components/common/Sidebar";
import Header from "@/components/common/Header";
import "@/styles/globals.css";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: 1 } },
});

const NO_LAYOUT = new Set(["/login", "/logged-out", "/forbidden", "/callback"]);

export default function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const showLayout = !NO_LAYOUT.has(router.pathname);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    const done = () => setAnimKey((k) => k + 1);
    router.events.on("routeChangeComplete", done);
    return () => router.events.off("routeChangeComplete", done);
  }, [router.events]);

  if (!showLayout) {
    return (
      <QueryClientProvider client={queryClient}>
        <Component {...pageProps} />
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <Sidebar />
        <div
          style={{
            marginLeft: 240,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            minHeight: "100vh",
            overflow: "hidden",
          }}
        >
          <Header />
          <main
            style={{
              flex: 1,
              overflowY: "auto",
              backgroundColor: "var(--color-surface)",
              padding: 32,
            }}
          >
            <div
              key={animKey}
              className="page-enter"
              style={{ maxWidth: 1400, margin: "0 auto" }}
            >
              <Component {...pageProps} />
            </div>
          </main>
        </div>
      </div>
    </QueryClientProvider>
  );
}
