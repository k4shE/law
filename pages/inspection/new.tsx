import Head from "next/head";
import { useRouter } from "next/router";
import { useForm, FormProvider } from "react-hook-form";
import { withAuth } from "@/lib/with-auth";
import { useQueryClient } from "@tanstack/react-query";
import { createInspection } from "@/lib/services/inspection.service";
import { uploadAll } from "@/lib/services/attachment.service";
import FormPage from "@/components/common/FormPage";
import FormActionBar from "@/components/common/FormActionBar";
import InspectionSettingsForm from "@/components/inspection/InspectionSettingsForm";
import AttachmentField from "@/components/ui/AttachmentField";
import { useState } from "react";

function NewInspectionPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const methods = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  async function onSubmit(data: unknown) {
    setIsSubmitting(true);
    const result = await createInspection(data as never);
    if (files.length > 0) await uploadAll(result.id, "inspection", files);
    qc.invalidateQueries({ queryKey: ["inspections"] });
    router.push("/inspection");
  }

  return (
    <>
      <Head><title>Шалгалт бүртгэх</title></Head>
      <FormPage title="Дотоод хяналт шалгалт бүртгэх" backHref="/inspection">
        <FormProvider {...methods}>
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
