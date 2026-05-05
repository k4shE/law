import Head from "next/head";
import { useState } from "react";
import { useRouter } from "next/router";
import { useAuthStore } from "@/lib/auth-store";
import { User, Lock } from "lucide-react";
import {
  AuthShell,
  ErrorBanner,
  FieldLabel,
  GhostButton,
  PrimaryButton,
  TextInput,
} from "@/components/common/AuthShell";

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!username || !password) {
      setError("Нэвтрэх нэр болон нууц үгээ оруулна уу.");
      return;
    }
    setLoading(true);
    try {
      const { login } = await import("@/lib/auth-api");
      const resp = await login({ username, password });
      setAuth(resp.user, resp.accessToken, resp.refreshToken);
      const next =
        typeof router.query.next === "string" ? router.query.next : "/dashboard";
      router.replace(next);
    } catch (err) {
      // Distinguish wrong-credentials (401) from network/CORS/server failures.
      // axios surfaces the response on err.response; missing means the request
      // never reached the backend.
      const e = err as { response?: { status?: number }; message?: string; code?: string };
      if (e?.response?.status === 401) {
        setError("Нэвтрэх нэр эсвэл нууц үг буруу байна.");
      } else if (!e?.response) {
        setError("Сервертэй холбогдож чадсангүй. Сүлжээгээ шалгана уу.");
      } else {
        setError(`Серверийн алдаа (${e.response.status}). Дараа дахин оролдоно уу.`);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Head>
        <title>Нэвтрэх — ХЗДХЯ Хяналт шалгалт</title>
      </Head>

      <AuthShell
        title="Нэвтрэх"
        subtitle="Системд нэвтрэхийн тулд мэдээллээ оруулна уу."
      >
        {(palette) => (
          <>
            {error && <ErrorBanner palette={palette}>{error}</ErrorBanner>}

            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: 16 }}
            >
              <div>
                <FieldLabel palette={palette}>
                  Нэвтрэх нэр <span style={{ color: "#ef4444" }}>*</span>
                </FieldLabel>
                <TextInput
                  palette={palette}
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  placeholder="Хэрэглэгчийн нэр"
                  icon={<User size={14} />}
                />
              </div>

              <div>
                <FieldLabel palette={palette}>
                  Нууц үг <span style={{ color: "#ef4444" }}>*</span>
                </FieldLabel>
                <TextInput
                  palette={palette}
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  icon={<Lock size={14} />}
                />
                <div style={{ marginTop: 6, textAlign: "right" }}>
                  <button
                    type="button"
                    onClick={() => router.push("/forgot-password")}
                    style={{
                      background: "transparent",
                      border: "none",
                      padding: 0,
                      fontSize: 12.5,
                      color: palette.brandTitle,
                      cursor: "pointer",
                      textDecoration: "none",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.textDecoration = "underline")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.textDecoration = "none")}
                  >
                    Нууц үг мартсан уу?
                  </button>
                </div>
              </div>

              <PrimaryButton
                palette={palette}
                type="submit"
                loading={loading}
                style={{ marginTop: 4 }}
              >
                {loading ? "Нэвтэрч байна..." : "Нэвтрэх"}
              </PrimaryButton>

              <GhostButton
                palette={palette}
                type="button"
                onClick={() => router.push("/register")}
              >
                Бүртгүүлэх
              </GhostButton>
            </form>
          </>
        )}
      </AuthShell>
    </>
  );
}
