import { format } from "date-fns";
import Card from "@/components/common/Card";
import EllipsisMenu from "@/components/common/EllipsisMenu";
import { inspectionTypeLabel } from "@/lib/status";
import type { InspectionPlan } from "./InspectionPlanList";

interface InspectionPlanGridProps {
  items: InspectionPlan[];
  onEdit: (item: InspectionPlan) => void;
  onDelete: (item: InspectionPlan) => void;
}

export default function InspectionPlanGrid({ items, onEdit, onDelete }: InspectionPlanGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => (
        <Card key={item.id}>
          <div className="flex items-start justify-between">
            <span className="px-2 py-0.5 rounded-full text-xs bg-blue-50 text-blue-700">
              {inspectionTypeLabel(item.category)}
            </span>
            <EllipsisMenu
              items={[
                { label: "Засах", onClick: () => onEdit(item) },
                { label: "Устгах", onClick: () => onDelete(item), danger: true },
              ]}
            />
          </div>
          <h3 className="mt-2 font-medium text-gray-900 text-sm">{item.subject}</h3>
          <p className="mt-1 text-xs text-gray-500 line-clamp-2">{item.scope}</p>
          <div className="mt-3 text-xs text-gray-400">
            {format(new Date(item.startDate), "yyyy.MM.dd")} –{" "}
            {format(new Date(item.endDate), "yyyy.MM.dd")}
          </div>
          <div className="mt-1 text-xs text-gray-500">{item.responsibleUnit}</div>
        </Card>
      ))}
    </div>
  );
}
