import { useForm, FormProvider } from "react-hook-form";
import FormModal from "@/components/common/FormModal";
import OrganizationSettingsForm from "./OrganizationSettingsForm";
import type { Organization } from "./OrganizationList";

interface EditOrganizationProps {
  item: Organization;
  onClose: () => void;
  onUpdated: () => void;
}

export default function EditOrganization({ item, onClose, onUpdated }: EditOrganizationProps) {
  const methods = useForm({ defaultValues: item });

  function onSubmit(data: unknown) {
    console.log("update organization", data);
    onUpdated();
    onClose();
  }

  return (
    <FormProvider {...methods}>
      <FormModal
        title="Байгууллага засах"
        onClose={onClose}
        onSubmit={methods.handleSubmit(onSubmit)}
      >
        <OrganizationSettingsForm />
      </FormModal>
    </FormProvider>
  );
}
