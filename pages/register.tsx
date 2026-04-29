import Head from "next/head";
import { useState } from "react";
import { useRouter } from "next/router";
import { useAuthStore } from "@/lib/auth-store";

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

  async function handleSubmit(e: React.FormEvent) {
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
      setAuth(
        {
          id: resp.user.id,
          username: resp.user.username,
          fullName: `${resp.user.firstName} ${resp.user.lastName}`,
          role: resp.user.role as import("@/lib/auth-store").UserRole,
          organizationId: resp.user.organizationId ?? "",
        },
        resp.access_token,
        resp.refresh_token,
      );
      router.replace("/dashboard");
    } catch {
      setError(
        "Бүртгэл үүсгэхэд алдаа гарлаа. Нэвтрэх нэр давхардсан байж болно.",
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full h-10 px-3 border border-divider rounded-md text-sm font-sans text-ink bg-white outline-none focus:border-navy focus:ring-2 focus:ring-navy-light transition-shadow";

  return (
    <>
      <Head>
        <title>Бүртгүүлэх — ХЗДХЯ Хяналт шалгалт</title>
      </Head>
      <div className="min-h-screen bg-surface flex items-center justify-center p-4">
        <div className="bg-white border border-divider rounded-[10px] shadow-[0_4px_24px_rgba(0,0,0,0.08)] w-full max-w-[380px] overflow-hidden">
          {/* Header stripe */}
          <div className="bg-navy px-8 py-6">
            <div className="font-display text-xl text-white leading-tight">
              ХЗДХ Хяналт
            </div>
            <div className="font-sans text-xs text-white/60 mt-1">
              Дотоод хяналт шалгалтын мэдээллийн сан
            </div>
          </div>

          {/* Form */}
          <div className="px-8 py-7">
            <p className="text-[13px] text-slate font-sans mb-5 mt-0">
              Шинэ бүртгэл үүсгэхийн тулд мэдээллээ оруулна уу.
            </p>

            {error && (
              <div className="bg-risk-light border border-[#f5c0bc] rounded-md px-[14px] py-[10px] text-[13px] text-risk font-sans mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-[14px]">
              <div>
                <label className="block text-[13px] font-medium text-slate font-sans mb-1">
                  Нэвтрэх нэр <span className="text-risk">*</span>
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  className={inputClass}
                />
              </div>
              <div className="flex gap-2">
                <div>
                <label className="block text-[13px] font-medium text-slate font-sans mb-1">
                  Нэр <span className="text-risk">*</span>
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  autoComplete="name"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-slate font-sans mb-1">
                  Овог <span className="text-risk">*</span>
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  autoComplete="name"
                  className={inputClass}
                />
              </div>
              </div>
              <div className="flex gap-2">
                <div>
                  <label className="block text-[13px] font-medium text-slate font-sans mb-1">
                    Нууц үг <span className="text-risk">*</span>
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="new-password"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-slate font-sans mb-1">
                    Нууц үг давтах <span className="text-risk">*</span>
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    autoComplete="new-password"
                    className={inputClass}
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="mt-1.5 h-[42px] bg-navy disabled:opacity-50 text-white rounded-md text-sm font-medium font-sans cursor-pointer disabled:cursor-not-allowed transition-colors duration-100"
              >
                {loading ? "Бүртгэж байна..." : "Бүртгүүлэх"}
              </button>
              <button
                type="button"
                onClick={() => router.push("/login")}
                className="mt-2 h-[42px] bg-white border border-divider text-slate rounded-md text-sm font-medium font-sans cursor-pointer hover:bg-gray-100 transition-colors duration-100"
              >
                Нэвтрэх
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
