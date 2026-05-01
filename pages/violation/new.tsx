import Head from "next/head";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useForm, FormProvider } from "react-hook-form";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { can } from "@/lib/admin-access";
import { isForbiddenError, getApiErrorMessage } from "@/lib/error-utils";
import { useQueryClient } from "@tanstack/react-query";
import { createViolation } from "@/lib/services/violation.service";
import { uploadAll } from "@/lib/services/attachment.service";
import FormPage from "@/components/common/FormPage";
import FormActionBar from "@/components/common/FormActionBar";
import ViolationSettingsForm from "@/components/violation/ViolationSettingsForm";
import AttachmentField from "@/components/ui/AttachmentField";
import { useFilterStore } from "@/lib/filter-store";

function NewViolationPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const { year, orgId } = useFilterStore();
  const user = useAuthStore((s) => s.user);
  const allowed = can(user, "violation", "create");
  const methods = useForm({
    defaultValues: { year, orgId: orgId || "" },
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user && !allowed) router.replace("/violation");
  }, [user, allowed, router]);

  if (!user || !allowed) return null;

  async function onSubmit(data: unknown) {
    setIsSubmitting(true);
    setError("");
    try {
      const result = await createViolation(data as never);
      if (files.length > 0) await uploadAll(result.id, "violation", files);
      qc.invalidateQueries({ queryKey: ["violations"] });
      router.push("/violation");
    } catch (e) {
      setError(
        isForbiddenError(e)
          ? getApiErrorMessage(e) ?? "Зөрчил нэмэх эрх таньд байхгүй байна."
          : "Зөрчил хадгалахад алдаа гарлаа. Бүх шаардлагатай талбарыг бөглөсөн эсэхийг шалгана уу."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Head><title>Зөрчил бүртгэх</title></Head>
      <FormPage title="Алдаа, зөрчил бүртгэх" backHref="/violation">
        <FormProvider {...methods}>
          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 rounded-md px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}
          <ViolationSettingsForm />
          <AttachmentField entityType="violation" files={files} onFilesChange={setFiles} />
          <FormActionBar
            onCancel={() => router.push("/violation")}
            onSubmit={methods.handleSubmit(onSubmit)}
            isSubmitting={isSubmitting}
          />
        </FormProvider>
      </FormPage>
    </>
  );
}

export default withAuth(NewViolationPage);
