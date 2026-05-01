import Head from "next/head";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { ROLE_LABEL } from "@/lib/admin-access";
import {
  changePassword,
  getMe,
  updateProfile,
  type UpdateProfilePayload,
} from "@/lib/auth-api";
import { isForbiddenError, getApiErrorMessage } from "@/lib/error-utils";
import FormPage from "@/components/common/FormPage";
import FormSection, { FormGrid } from "@/components/common/FormSection";
import FormActionBar from "@/components/common/FormActionBar";
import Label from "@/components/ui/Label";
import Input from "@/components/ui/Input";
import PasswordInput from "@/components/ui/PasswordInput";
import type { UserRole } from "@/lib/auth-store";

interface ProfileForm {
  firstName: string;
  lastName: string;
  email: string;
}

interface PasswordForm {
  currentPassword: string;
  newPassword: string;
  newPasswordConfirm: string;
}

function Banner({ kind, children }: { kind: "ok" | "err"; children: React.ReactNode }) {
  const ok = kind === "ok";
  return (
    <div
      style={{
        marginBottom: 12,
        padding: "10px 14px",
        borderRadius: 8,
        fontSize: 13,
        background: ok ? "rgba(22,163,74,0.10)" : "rgba(220,38,38,0.10)",
        border: `1px solid ${ok ? "rgba(22,163,74,0.35)" : "rgba(220,38,38,0.35)"}`,
        color: ok ? "var(--status-good)" : "var(--color-danger)",
      }}
    >
      {children}
    </div>
  );
}

function ProfilePage() {
  const qc = useQueryClient();
  const me = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);

  const profileForm = useForm<ProfileForm>({
    defaultValues: { firstName: "", lastName: "", email: "" },
  });
  const passwordForm = useForm<PasswordForm>({
    defaultValues: { currentPassword: "", newPassword: "", newPasswordConfirm: "" },
  });

  const [profileSubmitting, setProfileSubmitting] = useState(false);
  const [profileMessage, setProfileMessage] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  const [passwordSubmitting, setPasswordSubmitting] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  // On mount, fetch the freshest profile from the server in case the cached
  // auth-store user is missing email/first/last (older session).
  useEffect(() => {
    let cancelled = false;
    getMe()
      .then((u) => {
        if (cancelled) return;
        profileForm.reset({
          firstName: u.firstName ?? "",
          lastName:  u.lastName  ?? "",
          email:     u.email     ?? "",
        });
        // Refresh cached auth payload so sidebar etc. picks up changes.
        if (me) setUser({ ...me, ...u });
      })
      .catch(() => {
        if (cancelled || !me) return;
        profileForm.reset({
          firstName: me.firstName ?? "",
          lastName:  me.lastName  ?? "",
          email:     me.email     ?? "",
        });
      });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onProfileSubmit(data: ProfileForm) {
    setProfileSubmitting(true);
    setProfileMessage(null);
    try {
      const payload: UpdateProfilePayload = {
        firstName: data.firstName,
        lastName:  data.lastName,
        email:     data.email || undefined,
      };
      const updated = await updateProfile(payload);
      if (me) setUser({ ...me, ...updated });
      qc.invalidateQueries({ queryKey: ["users"] });
      setProfileMessage({ kind: "ok", text: "Профайл шинэчлэгдлээ." });
    } catch (e) {
      setProfileMessage({
        kind: "err",
        text: isForbiddenError(e)
          ? getApiErrorMessage(e) ?? "Профайл засах эрх байхгүй байна."
          : getApiErrorMessage(e) ?? "Профайл шинэчлэхэд алдаа гарлаа.",
      });
    } finally {
      setProfileSubmitting(false);
    }
  }

  async function onPasswordSubmit(data: PasswordForm) {
    setPasswordMessage(null);
    if (data.newPassword !== data.newPasswordConfirm) {
      setPasswordMessage({ kind: "err", text: "Шинэ нууц үг таарахгүй байна." });
      return;
    }
    setPasswordSubmitting(true);
    try {
      await changePassword(data.currentPassword, data.newPassword);
      passwordForm.reset({ currentPassword: "", newPassword: "", newPasswordConfirm: "" });
      setPasswordMessage({ kind: "ok", text: "Нууц үг шинэчлэгдлээ. Бусад төхөөрөмжүүдээс гарсан болно." });
    } catch (e) {
      setPasswordMessage({
        kind: "err",
        text: getApiErrorMessage(e) ?? "Нууц үг солиход алдаа гарлаа.",
      });
    } finally {
      setPasswordSubmitting(false);
    }
  }

  if (!me) return null;

  return (
    <>
      <Head><title>Профайл</title></Head>
      <FormPage title="Миний профайл" backHref="/dashboard">
        {/* Read-only summary */}
        <FormSection title="Бүртгэл" first>
          <FormGrid>
            <div>
              <Label>Нэвтрэх нэр</Label>
              <div style={{ fontSize: 13.5, color: "var(--text1)", padding: "8px 0", fontFamily: "monospace" }}>
                {me.username}
              </div>
            </div>
            <div>
              <Label>Эрх</Label>
              <div style={{ fontSize: 13.5, color: "var(--text1)", padding: "8px 0" }}>
                {ROLE_LABEL[me.role as UserRole] ?? me.role}
              </div>
            </div>
          </FormGrid>
        </FormSection>

        {/* Editable profile info */}
        <form onSubmit={profileForm.handleSubmit(onProfileSubmit)}>
          <FormSection title="Хувийн мэдээлэл">
            {profileMessage && <Banner kind={profileMessage.kind}>{profileMessage.text}</Banner>}
            <FormGrid>
              <div>
                <Label>Овог</Label>
                <Input
                  {...profileForm.register("lastName")}
                  placeholder="Овог (эсвэл патронимикийн үсэг)"
                  error={profileForm.formState.errors.lastName?.message as string}
                />
              </div>
              <div>
                <Label required>Нэр</Label>
                <Input
                  {...profileForm.register("firstName", { required: "Нэрээ оруулна уу" })}
                  placeholder="Нэр"
                  error={profileForm.formState.errors.firstName?.message as string}
                />
              </div>
            </FormGrid>
            <FormGrid>
              <div>
                <Label>И-мэйл</Label>
                <Input
                  type="email"
                  autoComplete="email"
                  {...profileForm.register("email", {
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "И-мэйл хаяг буруу байна",
                    },
                  })}
                  placeholder="user@example.mn"
                  error={profileForm.formState.errors.email?.message as string}
                />
              </div>
              <div />
            </FormGrid>
          </FormSection>

          <FormActionBar
            onCancel={() => profileForm.reset()}
            onSubmit={profileForm.handleSubmit(onProfileSubmit)}
            isSubmitting={profileSubmitting}
            submitLabel="Хадгалах"
          />
        </form>

        {/* Change password */}
        <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} style={{ marginTop: 32 }}>
          <FormSection title="Нууц үг солих">
            {passwordMessage && <Banner kind={passwordMessage.kind}>{passwordMessage.text}</Banner>}
            <FormGrid>
              <div>
                <Label required>Одоогийн нууц үг</Label>
                <PasswordInput
                  autoComplete="current-password"
                  {...passwordForm.register("currentPassword", { required: "Одоогийн нууц үгээ оруулна уу" })}
                  error={passwordForm.formState.errors.currentPassword?.message as string}
                  placeholder="••••••••"
                />
              </div>
              <div />
            </FormGrid>
            <FormGrid>
              <div>
                <Label required>Шинэ нууц үг</Label>
                <PasswordInput
                  autoComplete="new-password"
                  {...passwordForm.register("newPassword", {
                    required: "Шинэ нууц үг оруулна уу",
                    minLength: { value: 6, message: "Хамгийн багадаа 6 тэмдэгт" },
                  })}
                  error={passwordForm.formState.errors.newPassword?.message as string}
                  placeholder="••••••••"
                />
              </div>
              <div>
                <Label required>Шинэ нууц үгээ давтах</Label>
                <PasswordInput
                  autoComplete="new-password"
                  {...passwordForm.register("newPasswordConfirm", {
                    required: "Дахин оруулна уу",
                  })}
                  error={passwordForm.formState.errors.newPasswordConfirm?.message as string}
                  placeholder="••••••••"
                />
              </div>
            </FormGrid>
          </FormSection>

          <FormActionBar
            onCancel={() => passwordForm.reset()}
            onSubmit={passwordForm.handleSubmit(onPasswordSubmit)}
            isSubmitting={passwordSubmitting}
            submitLabel="Нууц үг солих"
          />
        </form>
      </FormPage>
    </>
  );
}

export default withAuth(ProfilePage);
