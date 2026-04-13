import { useForm, FormProvider } from "react-hook-form";
import FormModal from "@/components/common/FormModal";
import InspectionPlanSettingsForm from "./InspectionPlanSettingsForm";
import type { InspectionPlan } from "./InspectionPlanList";

interface EditInspectionPlanProps {
  item: InspectionPlan;
  onClose: () => void;
  onUpdated: () => void;
}

export default function EditInspectionPlan({ item, onClose, onUpdated }: EditInspectionPlanProps) {
  const methods = useForm({ defaultValues: item });

  function onSubmit(data: unknown) {
    console.log("update plan", data);
    onUpdated();
    onClose();
  }

  return (
    <FormProvider {...methods}>
      <FormModal
        title="Төлөвлөгөө засах"
        onClose={onClose}
        onSubmit={methods.handleSubmit(onSubmit)}
        size="lg"
      >
        <InspectionPlanSettingsForm />
      </FormModal>
    </FormProvider>
  );
}
