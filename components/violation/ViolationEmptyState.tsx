import ModuleEmptyState from "@/components/common/ModuleEmptyState";
import AddButton from "@/components/common/AddButton";

interface ViolationEmptyStateProps {
  onCreate?: () => void;
}

export default function ViolationEmptyState({ onCreate }: ViolationEmptyStateProps) {
  return (
    <ModuleEmptyState
      title="Зөрчил байхгүй"
      description="Хяналт шалгалтаар илэрсэн алдаа, зөрчил бүртгэгдээгүй байна."
      action={onCreate ? <AddButton label="Зөрчил нэмэх" onClick={onCreate} /> : undefined}
    />
  );
}
