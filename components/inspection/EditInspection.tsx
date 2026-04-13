import { useForm, FormProvider } from "react-hook-form";
import FormModal from "@/components/common/FormModal";
import InspectionSettingsForm from "./InspectionSettingsForm";
import type { Inspection } from "./InspectionList";

interface EditInspectionProps {
  item: Inspection;
  onClose: () => void;
  onUpdated: () => void;
}

export default function EditInspection({ item, onClose, onUpdated }: EditInspectionProps) {
  const methods = useForm({ defaultValues: item });

  function onSubmit(data: unknown) {
    console.log("update inspection", data);
    onUpdated();
    onClose();
  }

  return (
    <FormProvider {...methods}>
      <FormModal
        title="Шалгалт засах"
        onClose={onClose}
        onSubmit={methods.handleSubmit(onSubmit)}
        size="lg"
      >
        <InspectionSettingsForm />
      </FormModal>
    </FormProvider>
  );
}
