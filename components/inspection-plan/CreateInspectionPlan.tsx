import { useForm, FormProvider } from "react-hook-form";
import FormModal from "@/components/common/FormModal";
import InspectionPlanSettingsForm from "./InspectionPlanSettingsForm";

interface CreateInspectionPlanProps {
  onClose: () => void;
  onCreated: () => void;
}

export default function CreateInspectionPlan({ onClose, onCreated }: CreateInspectionPlanProps) {
  const methods = useForm();

  function onSubmit(data: unknown) {
    console.log("create plan", data);
    onCreated();
    onClose();
  }

  return (
    <FormProvider {...methods}>
      <FormModal
        title="Төлөвлөгөө нэмэх"
        onClose={onClose}
        onSubmit={methods.handleSubmit(onSubmit)}
        size="lg"
      >
        <InspectionPlanSettingsForm />
      </FormModal>
    </FormProvider>
  );
}
