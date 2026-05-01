import ModuleEmptyState from "@/components/common/ModuleEmptyState";
import AddButton from "@/components/common/AddButton";

interface InspectionEmptyStateProps {
  onCreate?: () => void;
}

export default function InspectionEmptyState({ onCreate }: InspectionEmptyStateProps) {
  return (
    <ModuleEmptyState
      title="Хяналт шалгалт байхгүй"
      description="Дотоод хяналт шалгалтын бүртгэл байхгүй байна."
      action={onCreate ? <AddButton label="Шалгалт нэмэх" onClick={onCreate} /> : undefined}
    />
  );
}
