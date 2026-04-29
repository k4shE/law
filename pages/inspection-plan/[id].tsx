import Head from "next/head";
import { useRouter } from "next/router";
import { useForm, FormProvider } from "react-hook-form";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { withAuth } from "@/lib/with-auth";
import { getInspectionPlan, updateInspectionPlan } from "@/lib/services/inspection-plan.service";
import { uploadAll } from "@/lib/services/attachment.service";
import FormPage from "@/components/common/FormPage";
import FormActionBar from "@/components/common/FormActionBar";
import InspectionPlanSettingsForm from "@/components/inspection-plan/InspectionPlanSettingsForm";
import AttachmentField from "@/components/ui/AttachmentField";
import { useEffect, useState } from "react";

function EditInspectionPlanPage() {
  const router = useRouter();
  const { id } = router.query;
  const qc = useQueryClient();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const { data: item, isLoading } = useQuery({
    queryKey: ["inspection-plan", id],
    queryFn: () => getInspectionPlan(id as string),
    enabled: !!id,
  });

  const methods = useForm();

  useEffect(() => {
    if (item) methods.reset(item);
  }, [item, methods]);

  async function onSubmit(data: unknown) {
    setIsSubmitting(true);
    await updateInspectionPlan(id as string, data as never);
    if (files.length > 0) await uploadAll(id as string, "inspection-plan", files);
    setFiles([]);
    qc.invalidateQueries({ queryKey: ["inspection-plans"] });
    router.push("/inspection-plan");
  }

  return (
    <>
      <Head><title>Төлөвлөгөө засах</title></Head>
      <FormPage title="Хяналт шалгалтын төлөвлөгөө засах" backHref="/inspection-plan">
        {isLoading ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--color-text-muted)", fontSize: 14 }}>
            Ачааллаж байна...
          </div>
        ) : !item ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--color-danger)", fontSize: 14 }}>
            Бичлэг олдсонгүй
          </div>
        ) : (
          <FormProvider {...methods}>
            <InspectionPlanSettingsForm />
            <AttachmentField entityId={id as string} entityType="inspection-plan" files={files} onFilesChange={setFiles} />
            <FormActionBar
              onCancel={() => router.push("/inspection-plan")}
              onSubmit={methods.handleSubmit(onSubmit)}
              isSubmitting={isSubmitting}
            />
          </FormProvider>
        )}
      </FormPage>
    </>
  );
}

export default withAuth(EditInspectionPlanPage);
