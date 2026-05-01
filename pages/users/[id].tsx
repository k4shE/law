import Head from "next/head";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useForm, FormProvider } from "react-hook-form";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { can } from "@/lib/admin-access";
import { isForbiddenError, getApiErrorMessage } from "@/lib/error-utils";
import {
  getUser,
  updateUser,
  type UpdateUserPayload,
} from "@/lib/services/user.service";
import FormPage from "@/components/common/FormPage";
import FormActionBar from "@/components/common/FormActionBar";
import UserSettingsForm from "@/components/user/UserSettingsForm";

function EditUserPage() {
  const router = useRouter();
  const { id } = router.query;
  const qc = useQueryClient();
  const me = useAuthStore((s) => s.user);
  const allowed = can(me, "user", "update");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const { data: item, isLoading } = useQuery({
    queryKey: ["user", id],
    queryFn: () => getUser(id as string),
    enabled: !!id,
  });

  const methods = useForm<UpdateUserPayload & { passwordConfirm?: string }>();

  useEffect(() => {
    if (item) {
      methods.reset({
        username: item.username,
        email: item.email ?? "",
        firstName: item.firstName ?? "",
        lastName: item.lastName ?? "",
        password: "",
        passwordConfirm: "",
        role: item.role,
        organizationId: item.organizationId ?? "",
        active: item.active,
      });
    }
  }, [item, methods]);

  useEffect(() => {
    if (me && !allowed) router.replace("/users");
  }, [me, allowed, router]);

  if (!me || !allowed) return null;

  async function onSubmit(data: UpdateUserPayload & { passwordConfirm?: string }) {
    if (!id) return;
    setIsSubmitting(true);
    setError("");
    try {
      const { passwordConfirm: _ignored, ...rest } = data;
      const payload: UpdateUserPayload = { ...rest };
      // empty password means "don't change"
      if (!payload.password) delete payload.password;
      // empty orgId means "no change"
      if (!payload.organizationId) delete payload.organizationId;
      // empty email means "clear it"; non-empty passes through
      if (payload.email === "") payload.email = undefined;
      await updateUser(id as string, payload);
      qc.invalidateQueries({ queryKey: ["users"] });
      qc.invalidateQueries({ queryKey: ["user", id] });
      router.push("/users");
    } catch (e) {
      setError(
        isForbiddenError(e)
          ? getApiErrorMessage(e) ?? "Хэрэглэгч засах эрх таньд байхгүй байна."
          : getApiErrorMessage(e) ?? "Хэрэглэгч хадгалахад алдаа гарлаа."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Head><title>Хэрэглэгч засах</title></Head>
      <FormPage title="Хэрэглэгч засах" backHref="/users">
        {isLoading ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--text3)", fontSize: 14 }}>
            Ачааллаж байна...
          </div>
        ) : !item ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--color-danger)", fontSize: 14 }}>
            Бичлэг олдсонгүй
          </div>
        ) : (
          <FormProvider {...methods}>
            {error && (
              <div className="mb-4 bg-red-50 border border-red-200 rounded-md px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}
            <UserSettingsForm isEdit />
            <FormActionBar
              onCancel={() => router.push("/users")}
              onSubmit={methods.handleSubmit(onSubmit)}
              isSubmitting={isSubmitting}
            />
          </FormProvider>
        )}
      </FormPage>
    </>
  );
}

export default withAuth(EditUserPage);
