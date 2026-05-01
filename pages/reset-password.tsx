import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Lock, ArrowLeft } from "lucide-react";
import {
  AuthShell,
  ErrorBanner,
  FieldLabel,
  GhostButton,
  PrimaryButton,
  TextInput,
  type AuthPalette,
} from "@/components/common/AuthShell";
import { resetPassword } from "@/lib/auth-api";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (router.isReady && typeof router.query.token === "string") {
      setToken(router.query.token);
    }
  }, [router.isReady, router.query.token]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!token) {
      setError("Холбоос буруу эсвэл token дутуу байна.");
      return;
    }
    if (password.length < 6) {
      setError("Нууц үг 6-аас доошгүй тэмдэгттэй байх ёстой.");
      return;
    }
    if (password !== confirm) {
      setError("Нууц үг таарахгүй байна.");
      return;
    }
    setLoading(true);
    try {
      await resetPassword(token, password);
      setDone(true);
      setTimeout(() => router.replace("/login"), 1500);
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      setError(e?.response?.data?.message ?? "Холбоос хүчингүй эсвэл хугацаа дууссан байна.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Head><title>Нууц үг шинэчлэх — ХЗДХЯ Хяналт шалгалт</title></Head>
      <AuthShell
        title="Шинэ нууц үг тогтоох"
        subtitle="Шинэ нууц үгээ оруулж баталгаажуулна уу."
      >
        {(palette: AuthPalette) => (
          <>
            {error && <ErrorBanner palette={palette}>{error}</ErrorBanner>}

            {done ? (
              <div
                style={{
                  background: palette.inputBg,
                  border: `1px solid ${palette.inputBorder}`,
                  borderRadius: 8,
                  padding: "14px 16px",
                  fontSize: 13.5,
                  color: palette.label,
                  lineHeight: 1.5,
                }}
              >
                Нууц үг амжилттай шинэчлэгдлээ. Нэвтрэх хуудас руу шилжиж байна...
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: 16 }}
              >
                <div>
                  <FieldLabel palette={palette}>
                    Шинэ нууц үг <span style={{ color: "#ef4444" }}>*</span>
                  </FieldLabel>
                  <TextInput
                    palette={palette}
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="new-password"
                    placeholder="••••••••"
                    icon={<Lock size={14} />}
                  />
                </div>

                <div>
                  <FieldLabel palette={palette}>
                    Нууц үгээ давтах <span style={{ color: "#ef4444" }}>*</span>
                  </FieldLabel>
                  <TextInput
                    palette={palette}
                    type="password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    autoComplete="new-password"
                    placeholder="••••••••"
                    icon={<Lock size={14} />}
                  />
                </div>

                <PrimaryButton
                  palette={palette}
                  type="submit"
                  loading={loading}
                  style={{ marginTop: 4 }}
                >
                  {loading ? "Хадгалж байна..." : "Шинэчлэх"}
                </PrimaryButton>
              </form>
            )}

            <GhostButton
              palette={palette}
              type="button"
              onClick={() => router.push("/login")}
              style={{ marginTop: done ? 16 : 0 }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <ArrowLeft size={14} />
                Нэвтрэх рүү буцах
              </span>
            </GhostButton>
          </>
        )}
      </AuthShell>
    </>
  );
}
