import { useForm, FormProvider } from "react-hook-form";
import FormModal from "@/components/common/FormModal";
import ViolationSettingsForm from "./ViolationSettingsForm";

interface CreateViolationProps {
  onClose: () => void;
  onCreated: () => void;
}

export default function CreateViolation({ onClose, onCreated }: CreateViolationProps) {
  const methods = useForm();

  function onSubmit(data: unknown) {
    console.log("create violation", data);
    onCreated();
    onClose();
  }

  return (
    <FormProvider {...methods}>
      <FormModal
        title="Зөрчил бүртгэх"
        onClose={onClose}
        onSubmit={methods.handleSubmit(onSubmit)}
        size="lg"
      >
        <ViolationSettingsForm />
      </FormModal>
    </FormProvider>
  );
}
