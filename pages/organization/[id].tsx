import Head from "next/head";
import { useRouter } from "next/router";
import { useForm, FormProvider } from "react-hook-form";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { withAuth } from "@/lib/with-auth";
import { getOrganization, updateOrganization } from "@/lib/services/organization.service";
import { uploadAll } from "@/lib/services/attachment.service";
import FormPage from "@/components/common/FormPage";
import FormActionBar from "@/components/common/FormActionBar";
import OrganizationSettingsForm from "@/components/organization/OrganizationSettingsForm";
import AttachmentField from "@/components/ui/AttachmentField";
import { useEffect, useState } from "react";

function EditOrganizationPage() {
  const router = useRouter();
  const { id } = router.query;
  const qc = useQueryClient();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const { data: item, isLoading } = useQuery({
    queryKey: ["organization", id],
    queryFn: () => getOrganization(id as string),
    enabled: !!id,
  });

  const methods = useForm();

  useEffect(() => {
    if (item) methods.reset(item);
  }, [item, methods]);

  async function onSubmit(data: unknown) {
    setIsSubmitting(true);
    await updateOrganization(id as string, data as never);
    if (files.length > 0) await uploadAll(id as string, "organization", files);
    setFiles([]);
    qc.invalidateQueries({ queryKey: ["organizations"] });
    router.push("/organization");
  }

  return (
    <>
      <Head><title>Байгууллага засах</title></Head>
      <FormPage title="Байгууллага засах" backHref="/organization">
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
            <OrganizationSettingsForm />
            <AttachmentField entityId={id as string} entityType="organization" files={files} onFilesChange={setFiles} />
            <FormActionBar
              onCancel={() => router.push("/organization")}
              onSubmit={methods.handleSubmit(onSubmit)}
              isSubmitting={isSubmitting}
            />
          </FormProvider>
        )}
      </FormPage>
    </>
  );
}

export default withAuth(EditOrganizationPage);
