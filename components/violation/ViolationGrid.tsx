import Card from "@/components/common/Card";
import EllipsisMenu from "@/components/common/EllipsisMenu";
import { formatMoney } from "@/lib/utils";
import type { Violation } from "./ViolationList";

interface ViolationGridProps {
  items: Violation[];
  onEdit: (item: Violation) => void;
  onDelete: (item: Violation) => void;
}

export default function ViolationGrid({ items, onEdit, onDelete }: ViolationGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => (
        <Card key={item.id}>
          <div className="flex items-start justify-between">
            <span className="text-sm font-medium text-gray-900">{item.inspectedOrg}</span>
            <EllipsisMenu
              items={[
                { label: "Засах", onClick: () => onEdit(item) },
                { label: "Устгах", onClick: () => onDelete(item), danger: true },
              ]}
            />
          </div>
          <p className="mt-2 text-sm text-gray-600 line-clamp-2">{item.summary}</p>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-red-600">{formatMoney(item.amount)}</span>
            <span className="text-xs text-gray-500">{item.offenderName}</span>
          </div>
          <div className="mt-2 text-xs text-gray-400">{item.violatedLaw} · {item.article}</div>
        </Card>
      ))}
    </div>
  );
}
