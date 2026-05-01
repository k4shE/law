import ModuleEmptyState from "@/components/common/ModuleEmptyState";
import AddButton from "@/components/common/AddButton";

interface OrganizationEmptyStateProps {
  onCreate?: () => void;
}

export default function OrganizationEmptyState({ onCreate }: OrganizationEmptyStateProps) {
  return (
    <ModuleEmptyState
      title="Байгууллага байхгүй"
      description="Системд бүртгэгдсэн байгууллага байхгүй байна."
      action={onCreate ? <AddButton label="Байгууллага нэмэх" onClick={onCreate} /> : undefined}
    />
  );
}
