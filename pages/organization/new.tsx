import Head from "next/head";
import { useRouter } from "next/router";
import { useForm, FormProvider } from "react-hook-form";
import { withAuth } from "@/lib/with-auth";
import ListHeader from "@/components/common/ListHeader";
import FormActionBar from "@/components/common/FormActionBar";
import OrganizationSettingsForm from "@/components/organization/OrganizationSettingsForm";

function NewOrganizationPage() {
  const router = useRouter();
  const methods = useForm({ defaultValues: { active: true } });

  function onSubmit(data: unknown) {
    console.log("create org", data);
    router.push("/organization");
  }

  return (
    <>
      <Head><title>Байгууллага нэмэх</title></Head>
      <ListHeader title="Байгууллага нэмэх" />
      <div className="max-w-2xl bg-white rounded-lg border border-gray-200 p-6">
        <FormProvider {...methods}>
          <OrganizationSettingsForm />
          <FormActionBar
            onCancel={() => router.back()}
            onSubmit={methods.handleSubmit(onSubmit)}
          />
        </FormProvider>
      </div>
    </>
  );
}

export default withAuth(NewOrganizationPage);
