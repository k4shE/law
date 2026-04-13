import Head from "next/head";
import { useState } from "react";
import { useRouter } from "next/router";
import { useAuthStore } from "@/lib/auth-store";

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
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
      setAuth(
        {
          id: resp.user.id,
          username: resp.user.username,
          fullName: resp.user.fullName,
          role: resp.user.role as import("@/lib/auth-store").UserRole,
          organizationId: resp.user.organizationId ?? "",
        },
        resp.access_token,
        resp.refresh_token
      );
      const next =
        typeof router.query.next === "string" ? router.query.next : "/dashboard";
      router.replace(next);
    } catch {
      setError("Нэвтрэх нэр эсвэл нууц үг буруу байна.");
    } finally {
      setLoading(false);
    }
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    height: 40,
    padding: "0 12px",
    border: "1px solid var(--color-border)",
    borderRadius: 6,
    fontSize: 14,
    fontFamily: '"IBM Plex Sans", sans-serif',
    color: "var(--color-text-primary)",
    outline: "none",
    backgroundColor: "#fff",
    boxSizing: "border-box",
  };

  return (
    <>
      <Head>
        <title>Нэвтрэх — ХЗДХЯ Хяналт шалгалт</title>
      </Head>
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "var(--color-surface)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 16,
        }}
      >
        <div
          style={{
            backgroundColor: "#fff",
            border: "1px solid var(--color-border)",
            borderRadius: 10,
            boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
            width: "100%",
            maxWidth: 380,
            overflow: "hidden",
          }}
        >
          {/* Header stripe */}
          <div
            style={{
              backgroundColor: "var(--color-primary)",
              padding: "24px 32px",
            }}
          >
            <div
              style={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: 20,
                color: "#fff",
                lineHeight: 1.2,
              }}
            >
              ХЗДХ Хяналт
            </div>
            <div
              style={{
                fontFamily: '"IBM Plex Sans", sans-serif',
                fontSize: 12,
                color: "rgba(255,255,255,0.6)",
                marginTop: 4,
              }}
            >
              Дотоод хяналт шалгалтын мэдээллийн сан
            </div>
          </div>

          {/* Form */}
          <div style={{ padding: "28px 32px" }}>
            <p
              style={{
                fontSize: 13,
                color: "var(--color-text-secondary)",
                fontFamily: '"IBM Plex Sans", sans-serif',
                marginBottom: 20,
                marginTop: 0,
              }}
            >
              Системд нэвтрэхийн тулд мэдээллээ оруулна уу.
            </p>

            {error && (
              <div
                style={{
                  backgroundColor: "var(--color-danger-light)",
                  border: "1px solid #f5c0bc",
                  borderRadius: 6,
                  padding: "10px 14px",
                  fontSize: 13,
                  color: "var(--color-danger)",
                  fontFamily: '"IBM Plex Sans", sans-serif',
                  marginBottom: 16,
                }}
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "var(--color-text-secondary)",
                    fontFamily: '"IBM Plex Sans", sans-serif',
                    marginBottom: 4,
                  }}
                >
                  Нэвтрэх нэр <span style={{ color: "var(--color-danger)" }}>*</span>
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  style={inputStyle}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-primary)";
                    e.currentTarget.style.boxShadow = "0 0 0 3px var(--color-primary-light)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-border)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
              </div>
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "var(--color-text-secondary)",
                    fontFamily: '"IBM Plex Sans", sans-serif',
                    marginBottom: 4,
                  }}
                >
                  Нууц үг <span style={{ color: "var(--color-danger)" }}>*</span>
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  style={inputStyle}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-primary)";
                    e.currentTarget.style.boxShadow = "0 0 0 3px var(--color-primary-light)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-border)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                style={{
                  marginTop: 6,
                  height: 42,
                  backgroundColor: loading ? "#8fa8c8" : "var(--color-primary)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 500,
                  fontFamily: '"IBM Plex Sans", sans-serif',
                  cursor: loading ? "not-allowed" : "pointer",
                  transition: "background-color 100ms",
                }}
              >
                {loading ? "Нэвтэрч байна..." : "Нэвтрэх"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
