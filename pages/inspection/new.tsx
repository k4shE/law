import Head from "next/head";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useForm, FormProvider } from "react-hook-form";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { can } from "@/lib/admin-access";
import { isForbiddenError, getApiErrorMessage } from "@/lib/error-utils";
import { useQueryClient } from "@tanstack/react-query";
import { createInspection } from "@/lib/services/inspection.service";
import { uploadAll } from "@/lib/services/attachment.service";
import FormPage from "@/components/common/FormPage";
import FormActionBar from "@/components/common/FormActionBar";
import InspectionSettingsForm from "@/components/inspection/InspectionSettingsForm";
import AttachmentField from "@/components/ui/AttachmentField";

function NewInspectionPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const allowed = can(user, "inspection", "create");
  const methods = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user && !allowed) router.replace("/inspection");
  }, [user, allowed, router]);

  if (!user || !allowed) return null;

  async function onSubmit(data: unknown) {
    setIsSubmitting(true);
    setError("");
    try {
      const result = await createInspection(data as never);
      if (files.length > 0) await uploadAll(result.id, "inspection", files);
      qc.invalidateQueries({ queryKey: ["inspections"] });
      router.push("/inspection");
    } catch (e) {
      setError(
        isForbiddenError(e)
          ? getApiErrorMessage(e) ?? "Шалгалт нэмэх эрх таньд байхгүй байна."
          : "Шалгалт хадгалахад алдаа гарлаа. Бүх шаардлагатай талбарыг бөглөсөн эсэхийг шалгана уу."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Head><title>Шалгалт бүртгэх</title></Head>
      <FormPage title="Дотоод хяналт шалгалт бүртгэх" backHref="/inspection">
        <FormProvider {...methods}>
          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 rounded-md px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}
          <InspectionSettingsForm />
          <AttachmentField entityType="inspection" files={files} onFilesChange={setFiles} />
          <FormActionBar
            onCancel={() => router.push("/inspection")}
            onSubmit={methods.handleSubmit(onSubmit)}
            isSubmitting={isSubmitting}
          />
        </FormProvider>
      </FormPage>
    </>
  );
}

export default withAuth(NewInspectionPage);
