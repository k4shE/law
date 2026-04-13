import ModuleEmptyState from "@/components/common/ModuleEmptyState";
import AddButton from "@/components/common/AddButton";

interface InspectionPlanEmptyStateProps {
  onCreate: () => void;
}

export default function InspectionPlanEmptyState({ onCreate }: InspectionPlanEmptyStateProps) {
  return (
    <ModuleEmptyState
      title="Төлөвлөгөө байхгүй"
      description="Хяналт шалгалтын жилийн төлөвлөгөө бүртгэгдээгүй байна."
      action={<AddButton label="Төлөвлөгөө нэмэх" onClick={onCreate} />}
    />
  );
}
