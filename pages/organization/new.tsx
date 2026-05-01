import Head from "next/head";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useForm, FormProvider } from "react-hook-form";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { isSysadmin } from "@/lib/admin-access";
import { isForbiddenError, getApiErrorMessage } from "@/lib/error-utils";
import { useQueryClient } from "@tanstack/react-query";
import { createOrganization } from "@/lib/services/organization.service";
import { uploadAll } from "@/lib/services/attachment.service";
import FormPage from "@/components/common/FormPage";
import FormActionBar from "@/components/common/FormActionBar";
import OrganizationSettingsForm from "@/components/organization/OrganizationSettingsForm";
import AttachmentField from "@/components/ui/AttachmentField";

function NewOrganizationPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const allowed = isSysadmin(user);
  const methods = useForm({ defaultValues: { active: true } });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user && !allowed) router.replace("/organization");
  }, [user, allowed, router]);

  if (!user || !allowed) return null;

  async function onSubmit(data: unknown) {
    setIsSubmitting(true);
    setError("");
    try {
      const result = await createOrganization(data as never);
      if (files.length > 0) await uploadAll(result.id, "organization", files);
      qc.invalidateQueries({ queryKey: ["organizations"] });
      router.push("/organization");
    } catch (e) {
      setError(
        isForbiddenError(e)
          ? getApiErrorMessage(e) ?? "Байгууллага нэмэх эрх таньд байхгүй байна."
          : "Байгууллага хадгалахад алдаа гарлаа. Бүх шаардлагатай талбарыг бөглөсөн эсэхийг шалгана уу."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Head><title>Байгууллага нэмэх</title></Head>
      <FormPage title="Байгууллага нэмэх" backHref="/organization">
        <FormProvider {...methods}>
          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 rounded-md px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}
          <OrganizationSettingsForm />
          <AttachmentField entityType="organization" files={files} onFilesChange={setFiles} />
          <FormActionBar
            onCancel={() => router.push("/organization")}
            onSubmit={methods.handleSubmit(onSubmit)}
            isSubmitting={isSubmitting}
          />
        </FormProvider>
      </FormPage>
    </>
  );
}

export default withAuth(NewOrganizationPage);
