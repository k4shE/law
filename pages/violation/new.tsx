import Head from "next/head";
import { useRouter } from "next/router";
import { useForm, FormProvider } from "react-hook-form";
import { withAuth } from "@/lib/with-auth";
import { useQueryClient } from "@tanstack/react-query";
import { createViolation } from "@/lib/services/violation.service";
import FormPage from "@/components/common/FormPage";
import FormActionBar from "@/components/common/FormActionBar";
import ViolationSettingsForm from "@/components/violation/ViolationSettingsForm";
import { useState } from "react";

function NewViolationPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const methods = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(data: unknown) {
    setIsSubmitting(true);
    await createViolation(data as never);
    qc.invalidateQueries({ queryKey: ["violations"] });
    router.push("/violation");
  }

  return (
    <>
      <Head><title>Зөрчил бүртгэх</title></Head>
      <FormPage title="Алдаа, зөрчил бүртгэх" backHref="/violation">
        <FormProvider {...methods}>
          <ViolationSettingsForm />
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
