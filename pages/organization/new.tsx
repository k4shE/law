import Head from "next/head";
import { useRouter } from "next/router";
import { useForm, FormProvider } from "react-hook-form";
import { withAuth } from "@/lib/with-auth";
import { useQueryClient } from "@tanstack/react-query";
import { createOrganization } from "@/lib/services/organization.service";
import { uploadAll } from "@/lib/services/attachment.service";
import FormPage from "@/components/common/FormPage";
import FormActionBar from "@/components/common/FormActionBar";
import OrganizationSettingsForm from "@/components/organization/OrganizationSettingsForm";
import AttachmentField from "@/components/ui/AttachmentField";
import { useState } from "react";

function NewOrganizationPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const methods = useForm({ defaultValues: { active: true } });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  async function onSubmit(data: unknown) {
    setIsSubmitting(true);
    const result = await createOrganization(data as never);
    if (files.length > 0) await uploadAll(result.id, "organization", files);
    qc.invalidateQueries({ queryKey: ["organizations"] });
    router.push("/organization");
  }

  return (
    <>
      <Head><title>Байгууллага нэмэх</title></Head>
      <FormPage title="Байгууллага нэмэх" backHref="/organization">
        <FormProvider {...methods}>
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
