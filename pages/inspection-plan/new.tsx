import Head from "next/head";
import { useRouter } from "next/router";
import { useForm, FormProvider } from "react-hook-form";
import { withAuth } from "@/lib/with-auth";
import { useQueryClient } from "@tanstack/react-query";
import { createInspectionPlan } from "@/lib/services/inspection-plan.service";
import FormPage from "@/components/common/FormPage";
import FormActionBar from "@/components/common/FormActionBar";
import InspectionPlanSettingsForm from "@/components/inspection-plan/InspectionPlanSettingsForm";
import { useState } from "react";

function NewInspectionPlanPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const methods = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(data: unknown) {
    setIsSubmitting(true);
    await createInspectionPlan(data as never);
    qc.invalidateQueries({ queryKey: ["inspection-plans"] });
    router.push("/inspection-plan");
  }

  return (
    <>
      <Head><title>Төлөвлөгөө нэмэх</title></Head>
      <FormPage title="Хяналт шалгалтын төлөвлөгөө нэмэх" backHref="/inspection-plan">
        <FormProvider {...methods}>
          <InspectionPlanSettingsForm />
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
