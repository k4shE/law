import { useEffect } from "react";
import { useRouter } from "next/router";
import { useAuthStore } from "@/lib/auth-store";

export default function CallbackPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  useEffect(() => {
    // Exchange the auth code/token from the query string, then redirect.
    const { token } = router.query;
    if (typeof token === "string") {
      // In production, validate and decode the token here.
      setAuth(
        {
          id: "1",
          username: "user",
          fullName: "Хэрэглэгч",
          role: "inspector",
          organizationId: "1",
          modules: [],
          permissions: [],
          rule: null,
        },
        token
      );
      router.replace("/dashboard");
    }
  }, [router, setAuth]);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
      }}
    >
      <p style={{ fontSize: 13.5, color: "var(--text3)" }}>Нэвтэрч байна...</p>
    </div>
  );
}
