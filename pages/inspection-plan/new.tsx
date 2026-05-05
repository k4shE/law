import Head from "next/head";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useForm, FormProvider } from "react-hook-form";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { can } from "@/lib/admin-access";
import { isForbiddenError, getApiErrorMessage } from "@/lib/error-utils";
import { useQueryClient } from "@tanstack/react-query";
import { createInspectionPlan } from "@/lib/services/inspection-plan.service";
import { uploadAll } from "@/lib/services/attachment.service";
import { useFilterStore } from "@/lib/filter-store";
import FormPage from "@/components/common/FormPage";
import FormActionBar from "@/components/common/FormActionBar";
import InspectionPlanSettingsForm from "@/components/inspection-plan/InspectionPlanSettingsForm";
import AttachmentField from "@/components/ui/AttachmentField";

function NewInspectionPlanPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const { orgId: filterOrgId } = useFilterStore();
  const allowed = can(user, "inspection-plan", "create");
  const methods = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user && !allowed) router.replace("/inspection-plan");
  }, [user, allowed, router]);

  if (!user || !allowed) return null;

  async function onSubmit(data: unknown) {
    setIsSubmitting(true);
    setError("");
    try {
      // Inject context-derived fields the form doesn't capture directly:
      // - orgId from the user's org (org-scoped) or global filter (sysadmin)
      // - year from the form's startDate
      const formData = data as Record<string, unknown> & { startDate?: string };
      const orgId = user!.organizationId ?? (filterOrgId || undefined);
      if (!orgId) {
        setError("Байгууллага сонгогдоогүй байна. Дээд талын шүүлтүүрээс байгууллагаа сонгоно уу.");
        setIsSubmitting(false);
        return;
      }
      const year = formData.startDate ? Number(formData.startDate.slice(0, 4)) : undefined;
      const payload = { ...formData, orgId, ...(year ? { year } : {}) } as never;
      const result = await createInspectionPlan(payload);
      if (files.length > 0) await uploadAll(result.id, "inspection-plan", files);
      qc.invalidateQueries({ queryKey: ["inspection-plans"] });
      router.push("/inspection-plan");
    } catch (e) {
      setError(
        isForbiddenError(e)
          ? getApiErrorMessage(e) ?? "Төлөвлөгөө нэмэх эрх таньд байхгүй байна."
          : getApiErrorMessage(e) ?? "Төлөвлөгөө хадгалахад алдаа гарлаа. Бүх шаардлагатай талбарыг бөглөсөн эсэхийг шалгана уу."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Head><title>Төлөвлөгөө нэмэх</title></Head>
      <FormPage title="Хяналт шалгалтын төлөвлөгөө нэмэх" backHref="/inspection-plan">
        <FormProvider {...methods}>
          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 rounded-md px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}
          <InspectionPlanSettingsForm />
          <AttachmentField entityType="inspection-plan" files={files} onFilesChange={setFiles} />
          <FormActionBar
            onCancel={() => router.push("/inspection-plan")}
            onSubmit={methods.handleSubmit(onSubmit)}
            isSubmitting={isSubmitting}
          />
        </FormProvider>
      </FormPage>
    </>
  );
}

export default withAuth(NewInspectionPlanPage);
