import { useForm, FormProvider } from "react-hook-form";
import FormModal from "@/components/common/FormModal";
import OrganizationSettingsForm from "./OrganizationSettingsForm";

interface CreateOrganizationProps {
  onClose: () => void;
  onCreated: () => void;
}

export default function CreateOrganization({ onClose, onCreated }: CreateOrganizationProps) {
  const methods = useForm({ defaultValues: { active: true } });

  function onSubmit(data: unknown) {
    console.log("create organization", data);
    onCreated();
    onClose();
  }

  return (
    <FormProvider {...methods}>
      <FormModal
        title="Байгууллага нэмэх"
        onClose={onClose}
        onSubmit={methods.handleSubmit(onSubmit)}
      >
        <OrganizationSettingsForm />
      </FormModal>
    </FormProvider>
  );
}
