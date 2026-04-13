import Head from "next/head";
import { useRouter } from "next/router";
import { useForm, FormProvider } from "react-hook-form";
import { withAuth } from "@/lib/with-auth";
import { useQueryClient } from "@tanstack/react-query";
import { createInspection } from "@/lib/services/inspection.service";
import FormPage from "@/components/common/FormPage";
import FormActionBar from "@/components/common/FormActionBar";
import InspectionSettingsForm from "@/components/inspection/InspectionSettingsForm";
import { useState } from "react";

function NewInspectionPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const methods = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(data: unknown) {
    setIsSubmitting(true);
    await createInspection(data as never);
    qc.invalidateQueries({ queryKey: ["inspections"] });
    router.push("/inspection");
  }

  return (
    <>
      <Head><title>Шалгалт бүртгэх</title></Head>
      <FormPage title="Дотоод хяналт шалгалт бүртгэх" backHref="/inspection">
        <FormProvider {...methods}>
          <InspectionSettingsForm />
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
