import Card from "@/components/common/Card";
import ActiveStatusBadge from "@/components/common/ActiveStatusBadge";
import EllipsisMenu from "@/components/common/EllipsisMenu";
import type { Organization } from "./OrganizationList";

interface OrganizationGridProps {
  items: Organization[];
  onEdit: (item: Organization) => void;
  onDelete: (item: Organization) => void;
}

export default function OrganizationGrid({ items, onEdit, onDelete }: OrganizationGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => (
        <Card key={item.id}>
          <div className="flex items-start justify-between">
            <ActiveStatusBadge active={item.active} />
            <EllipsisMenu
              items={[
                { label: "Засах", onClick: () => onEdit(item) },
                { label: "Устгах", onClick: () => onDelete(item), danger: true },
              ]}
            />
          </div>
          <h3 className="mt-2 font-medium text-gray-900 text-sm">{item.name}</h3>
          <p className="mt-1 text-xs text-gray-500">{item.type}</p>
          <div className="mt-3 text-xs text-gray-400">{item.contactEmail}</div>
        </Card>
      ))}
    </div>
  );
}
