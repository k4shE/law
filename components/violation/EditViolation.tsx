import { useForm, FormProvider } from "react-hook-form";
import FormModal from "@/components/common/FormModal";
import ViolationSettingsForm from "./ViolationSettingsForm";
import type { Violation } from "./ViolationList";

interface EditViolationProps {
  item: Violation;
  onClose: () => void;
  onUpdated: () => void;
}

export default function EditViolation({ item, onClose, onUpdated }: EditViolationProps) {
  const methods = useForm({ defaultValues: item });

  function onSubmit(data: unknown) {
    console.log("update violation", data);
    onUpdated();
    onClose();
  }

  return (
    <FormProvider {...methods}>
      <FormModal
        title="Зөрчил засах"
        onClose={onClose}
        onSubmit={methods.handleSubmit(onSubmit)}
        size="lg"
      >
        <ViolationSettingsForm />
      </FormModal>
    </FormProvider>
  );
}
