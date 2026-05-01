import Head from "next/head";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useForm, FormProvider } from "react-hook-form";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { can } from "@/lib/admin-access";
import { isForbiddenError, getApiErrorMessage } from "@/lib/error-utils";
import { useQueryClient } from "@tanstack/react-query";
import { createUser, type CreateUserPayload } from "@/lib/services/user.service";
import FormPage from "@/components/common/FormPage";
import FormActionBar from "@/components/common/FormActionBar";
import UserSettingsForm from "@/components/user/UserSettingsForm";

function NewUserPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const me = useAuthStore((s) => s.user);
  const allowed = can(me, "user", "create");
  const methods = useForm<CreateUserPayload & { passwordConfirm?: string }>({ defaultValues: { active: true, role: "user" } });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (me && !allowed) router.replace("/users");
  }, [me, allowed, router]);

  if (!me || !allowed) return null;

  async function onSubmit(data: CreateUserPayload & { passwordConfirm?: string }) {
    setIsSubmitting(true);
    setError("");
    try {
      const { passwordConfirm: _ignored, ...rest } = data;
      const payload: CreateUserPayload = {
        ...rest,
        organizationId: rest.organizationId || undefined,
        email: rest.email || undefined,
      };
      await createUser(payload);
      qc.invalidateQueries({ queryKey: ["users"] });
      router.push("/users");
    } catch (e) {
      setError(
        isForbiddenError(e)
          ? getApiErrorMessage(e) ?? "Хэрэглэгч нэмэх эрх таньд байхгүй байна."
          : getApiErrorMessage(e) ?? "Хэрэглэгч хадгалахад алдаа гарлаа. Талбаруудаа шалгана уу."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Head><title>Хэрэглэгч нэмэх</title></Head>
      <FormPage title="Хэрэглэгч нэмэх" backHref="/users">
        <FormProvider {...methods}>
          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 rounded-md px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}
          <UserSettingsForm />
          <FormActionBar
            onCancel={() => router.push("/users")}
            onSubmit={methods.handleSubmit(onSubmit)}
            isSubmitting={isSubmitting}
          />
        </FormProvider>
      </FormPage>
    </>
  );
}

export default withAuth(NewUserPage);
