import Card from "@/components/common/Card";
import EllipsisMenu from "@/components/common/EllipsisMenu";
import { formatMoney } from "@/lib/utils";
import type { Violation } from "./ViolationList";

interface ViolationGridProps {
  items: Violation[];
  onView: (item: Violation) => void;
  onEdit?: (item: Violation) => void;
  onDelete?: (item: Violation) => void;
}

export default function ViolationGrid({ items, onView, onEdit, onDelete }: ViolationGridProps) {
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
            <span style={{ fontSize: 13.5, fontWeight: 600, color: "var(--text1)", lineHeight: 1.4 }}>
              {item.inspectedOrg}
            </span>
            <span onClick={(e) => e.stopPropagation()}>
              <EllipsisMenu items={menu} />
            </span>
          </div>
          <p
            style={{
              marginTop: 8,
              fontSize: 13,
              color: "var(--text2)",
              lineHeight: 1.5,
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: 2,
              overflow: "hidden",
            }}
          >
            {item.summary}
          </p>
          <div
            style={{
              marginTop: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <span style={{ fontSize: 13.5, fontWeight: 700, color: "var(--color-danger)" }}>
              {formatMoney(item.amount)}
            </span>
            <span style={{ fontSize: 12, color: "var(--text3)", lineHeight: 1.4 }}>{item.offenderName}</span>
          </div>
          <div style={{ marginTop: 8, fontSize: 12, color: "var(--text3)", lineHeight: 1.4 }}>
            {item.violatedLaw} · {item.article}
          </div>
        </Card>
        );
      })}
    </div>
  );
}
