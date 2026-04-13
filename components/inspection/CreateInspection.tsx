import { useForm, FormProvider } from "react-hook-form";
import FormModal from "@/components/common/FormModal";
import InspectionSettingsForm from "./InspectionSettingsForm";

interface CreateInspectionProps {
  onClose: () => void;
  onCreated: () => void;
}

export default function CreateInspection({ onClose, onCreated }: CreateInspectionProps) {
  const methods = useForm();

  function onSubmit(data: unknown) {
    console.log("create inspection", data);
    onCreated();
    onClose();
  }

  return (
    <FormProvider {...methods}>
      <FormModal
        title="Шалгалт бүртгэх"
        onClose={onClose}
        onSubmit={methods.handleSubmit(onSubmit)}
        size="lg"
      >
        <InspectionSettingsForm />
      </FormModal>
    </FormProvider>
  );
}
