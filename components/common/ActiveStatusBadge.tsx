import { cn } from "@/lib/utils";

interface ActiveStatusBadgeProps {
  active: boolean;
}

export default function ActiveStatusBadge({ active }: ActiveStatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
        active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
      )}
    >
      {active ? "Идэвхтэй" : "Идэвхгүй"}
    </span>
  );
}
