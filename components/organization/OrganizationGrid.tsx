import Card from "@/components/common/Card";
import ActiveStatusBadge from "@/components/common/ActiveStatusBadge";
import EllipsisMenu from "@/components/common/EllipsisMenu";
import type { Organization } from "./OrganizationList";

interface OrganizationGridProps {
  items: Organization[];
  onView: (item: Organization) => void;
  onEdit?: (item: Organization) => void;
  onDelete?: (item: Organization) => void;
}

export default function OrganizationGrid({ items, onView, onEdit, onDelete }: OrganizationGridProps) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: 16,
      }}
    >
      {items.map((item) => {
        const menu: { label: string; onClick: () => void; danger?: boolean }[] = [
          { label: "Үзэх", onClick: () => onView(item) },
        ];
        if (onEdit) menu.push({ label: "Засах", onClick: () => onEdit(item) });
        if (onDelete) menu.push({ label: "Устгах", onClick: () => onDelete(item), danger: true });
        return (
          <Card key={item.id} onClick={() => onView(item)}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <ActiveStatusBadge active={item.active} />
              <span onClick={(e) => e.stopPropagation()}>
                <EllipsisMenu items={menu} />
              </span>
            </div>
            <h3
              style={{
                marginTop: 10,
                fontSize: 13.5,
                fontWeight: 600,
                color: "var(--text1)",
                lineHeight: 1.4,
              }}
            >
              {item.name}
            </h3>
            <p style={{ marginTop: 4, fontSize: 12, color: "var(--text2)", lineHeight: 1.4 }}>{item.type}</p>
            <div style={{ marginTop: 12, fontSize: 12, color: "var(--text3)", lineHeight: 1.4 }}>
              {item.contactEmail}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
