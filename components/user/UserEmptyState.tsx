import ModuleEmptyState from "@/components/common/ModuleEmptyState";
import AddButton from "@/components/common/AddButton";

interface Props {
  onCreate?: () => void;
}

export default function UserEmptyState({ onCreate }: Props) {
  return (
    <ModuleEmptyState
      title="Хэрэглэгч байхгүй"
      description="Системд бүртгэгдсэн хэрэглэгч байхгүй байна."
      action={onCreate ? <AddButton label="Хэрэглэгч нэмэх" onClick={onCreate} /> : undefined}
    />
  );
}
