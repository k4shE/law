import Head from "next/head";
import { useRouter } from "next/router";
import { useForm, FormProvider } from "react-hook-form";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { withAuth } from "@/lib/with-auth";
import { getViolation, updateViolation } from "@/lib/services/violation.service";
import FormPage from "@/components/common/FormPage";
import FormActionBar from "@/components/common/FormActionBar";
import ViolationSettingsForm from "@/components/violation/ViolationSettingsForm";
import { useEffect, useState } from "react";

function EditViolationPage() {
  const router = useRouter();
  const { id } = router.query;
  const qc = useQueryClient();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: item, isLoading } = useQuery({
    queryKey: ["violation", id],
    queryFn: () => getViolation(id as string),
    enabled: !!id,
  });

  const methods = useForm();

  useEffect(() => {
    if (item) methods.reset(item);
  }, [item, methods]);

  async function onSubmit(data: unknown) {
    setIsSubmitting(true);
    await updateViolation(id as string, data as never);
    qc.invalidateQueries({ queryKey: ["violations"] });
    router.push("/violation");
  }

  return (
    <>
      <Head><title>Зөрчил засах</title></Head>
      <FormPage title="Алдаа, зөрчил засах" backHref="/violation">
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
            <ViolationSettingsForm />
            <FormActionBar
              onCancel={() => router.push("/violation")}
              onSubmit={methods.handleSubmit(onSubmit)}
              isSubmitting={isSubmitting}
            />
          </FormProvider>
        )}
      </FormPage>
    </>
  );
}

export default withAuth(EditViolationPage);
