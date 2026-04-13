import { format } from "date-fns";
import Card from "@/components/common/Card";
import EllipsisMenu from "@/components/common/EllipsisMenu";
import { inspectionTypeLabel, type InspectionType } from "@/lib/status";
import { formatMoney } from "@/lib/utils";
import type { Inspection } from "./InspectionList";

interface InspectionGridProps {
  items: Inspection[];
  onView: (item: Inspection) => void;
  onEdit: (item: Inspection) => void;
  onDelete: (item: Inspection) => void;
}

export default function InspectionGrid({ items, onView, onEdit, onDelete }: InspectionGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => (
        <Card key={item.id} onClick={() => onView(item)}>
          <div className="flex items-start justify-between">
            <span className="px-2 py-0.5 rounded-full text-xs bg-indigo-50 text-indigo-700">
              {inspectionTypeLabel(item.type)}
            </span>
            <div onClick={(e) => e.stopPropagation()}>
              <EllipsisMenu
                items={[
                  { label: "Засах", onClick: () => onEdit(item) },
                  { label: "Устгах", onClick: () => onDelete(item), danger: true },
                ]}
              />
            </div>
          </div>
          <h3 className="mt-2 font-medium text-gray-900 text-sm">{item.inspectedOrg}</h3>
          <p className="mt-1 text-xs text-gray-500 line-clamp-2">{item.subject}</p>
          <div className="mt-3 text-xs text-gray-400">
            {format(new Date(item.startDate), "yyyy.MM.dd")} –{" "}
            {format(new Date(item.endDate), "yyyy.MM.dd")}
          </div>
          <div className="mt-2 flex justify-between text-xs text-gray-600">
            <span>{item.violationCount} зөрчил</span>
            <span className="text-red-600 font-medium">{formatMoney(item.violationAmount)}</span>
          </div>
        </Card>
      ))}
    </div>
  );
}
