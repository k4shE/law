import Head from "next/head";
import { useRouter } from "next/router";
import { useState } from "react";
import { Mail, ArrowLeft } from "lucide-react";
import {
  AuthShell,
  ErrorBanner,
  FieldLabel,
  GhostButton,
  PrimaryButton,
  TextInput,
  type AuthPalette,
} from "@/components/common/AuthShell";
import { forgotPassword } from "@/lib/auth-api";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!email) {
      setError("И-мэйл хаягаа оруулна уу.");
      return;
    }
    setLoading(true);
    try {
      await forgotPassword(email);
      setSent(true);
    } catch {
      setError("Сэргээх холбоос үүсгэхэд алдаа гарлаа. Дараа дахин оролдоно уу.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Head><title>Нууц үг сэргээх — ХЗДХЯ Хяналт шалгалт</title></Head>
      <AuthShell
        title="Нууц үгээ сэргээх"
        subtitle="Бүртгэлтэй и-мэйл хаягаа оруулна уу. Нууц үг сэргээх холбоос илгээнэ."
      >
        {(palette: AuthPalette) => (
          <>
            {error && <ErrorBanner palette={palette}>{error}</ErrorBanner>}

            {sent ? (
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
                Хэрэв бүртгэлтэй и-мэйл хаяг бол сэргээх холбоосыг илгээлээ.
                Хайрцгаа шалгана уу. Холбоос 60 минутын дотор хүчинтэй.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: 16 }}
              >
                <div>
                  <FieldLabel palette={palette}>
                    И-мэйл <span style={{ color: "#ef4444" }}>*</span>
                  </FieldLabel>
                  <TextInput
                    palette={palette}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    placeholder="user@example.mn"
                    icon={<Mail size={14} />}
                  />
                </div>

                <PrimaryButton
                  palette={palette}
                  type="submit"
                  loading={loading}
                  style={{ marginTop: 4 }}
                >
                  {loading ? "Илгээж байна..." : "Сэргээх холбоос илгээх"}
                </PrimaryButton>
              </form>
            )}
            <br />

            <GhostButton
              palette={palette}
              type="button"
              onClick={() => router.push("/login")}
              style={{ marginTop: sent ? 16 : 0 }}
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
