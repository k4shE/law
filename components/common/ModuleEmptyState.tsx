import { FileSearch } from "lucide-react";

interface ModuleEmptyStateProps {
  title?: string;
  description?: string;
  action?: React.ReactNode;
}

export default function ModuleEmptyState({
  title = "Мэдээлэл байхгүй",
  description = "Одоогоор бүртгэгдсэн мэдээлэл байхгүй байна.",
  action,
}: ModuleEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <FileSearch className="w-12 h-12 text-gray-300 mb-4" />
      <h3 className="text-lg font-medium text-gray-700">{title}</h3>
      <p className="mt-1 text-sm text-gray-500">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
