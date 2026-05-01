import Head from "next/head";
import { useState } from "react";
import { useRouter } from "next/router";
import { useAuthStore } from "@/lib/auth-store";
import { User, Lock, BadgeCheck } from "lucide-react";
import {
  AuthShell,
  ErrorBanner,
  FieldLabel,
  GhostButton,
  PrimaryButton,
  TextInput,
} from "@/components/common/AuthShell";

export default function RegisterPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!firstName || !lastName || !username || !password || !confirmPassword) {
      setError("Бүх талбарыг бөглөнө үү.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Нууц үг таарахгүй байна.");
      return;
    }
    setLoading(true);
    try {
      const { register } = await import("@/lib/auth-api");
      const resp = await register({ username, password, firstName, lastName });
      setAuth(resp.user, resp.accessToken, resp.refreshToken);
      router.replace("/dashboard");
    } catch {
      setError("Бүртгэл үүсгэхэд алдаа гарлаа. Нэвтрэх нэр давхардсан байж болно.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Head>
        <title>Бүртгүүлэх — ХЗДХЯ Хяналт шалгалт</title>
      </Head>

      <AuthShell
        title="Бүртгүүлэх"
        subtitle="Шинэ бүртгэл үүсгэхийн тулд мэдээллээ оруулна уу."
      >
        {(palette) => (
          <>
            {error && <ErrorBanner palette={palette}>{error}</ErrorBanner>}

            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: 14 }}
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

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div>
                  <FieldLabel palette={palette}>
                    Нэр <span style={{ color: "#ef4444" }}>*</span>
                  </FieldLabel>
                  <TextInput
                    palette={palette}
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    autoComplete="given-name"
                    placeholder="Нэр"
                    icon={<BadgeCheck size={14} />}
                  />
                </div>
                <div>
                  <FieldLabel palette={palette}>
                    Овог <span style={{ color: "#ef4444" }}>*</span>
                  </FieldLabel>
                  <TextInput
                    palette={palette}
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    autoComplete="family-name"
                    placeholder="Овог"
                  />
                </div>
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
                  autoComplete="new-password"
                  icon={<Lock size={14} />}
                />
              </div>

              <div>
                <FieldLabel palette={palette}>
                  Нууц үг давтах <span style={{ color: "#ef4444" }}>*</span>
                </FieldLabel>
                <TextInput
                  palette={palette}
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  icon={<Lock size={14} />}
                />
              </div>

              <PrimaryButton
                palette={palette}
                type="submit"
                loading={loading}
                style={{ marginTop: 4 }}
              >
                {loading ? "Бүртгэж байна..." : "Бүртгүүлэх"}
              </PrimaryButton>

              <GhostButton
                palette={palette}
                type="button"
                onClick={() => router.push("/login")}
              >
                Нэвтрэх
              </GhostButton>
            </form>
          </>
        )}
      </AuthShell>
    </>
  );
}
