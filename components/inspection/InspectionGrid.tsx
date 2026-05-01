import { format } from "date-fns";
import Card from "@/components/common/Card";
import EllipsisMenu from "@/components/common/EllipsisMenu";
import { inspectionTypeLabel, type InspectionType } from "@/lib/status";
import { formatMoney } from "@/lib/utils";
import type { Inspection } from "./InspectionList";

const TYPE_BADGE: Record<InspectionType, { bg: string; fg: string; dot: string }> = {
  planned:     { bg: "var(--color-primary-light)", fg: "var(--badge-blue-fg)",   dot: "var(--badge-blue-dot)" },
  preventive:  { bg: "var(--color-warning-light)", fg: "var(--badge-orange-fg)", dot: "var(--badge-orange-dot)" },
  performance: { bg: "var(--color-success-light)", fg: "var(--badge-green-fg)",  dot: "var(--badge-green-dot)" },
  unplanned:   { bg: "var(--color-primary-light)", fg: "var(--badge-purple-fg)", dot: "var(--badge-purple-dot)" },
};

interface InspectionGridProps {
  items: Inspection[];
  onView: (item: Inspection) => void;
  onEdit: (item: Inspection) => void;
  onDelete: (item: Inspection) => void;
}

export default function InspectionGrid({ items, onView, onEdit, onDelete }: InspectionGridProps) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: 16,
      }}
    >
      {items.map((item) => {
        const badge = TYPE_BADGE[item.type] ?? TYPE_BADGE.planned;
        return (
          <Card key={item.id} onClick={() => onView(item)}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "3px 10px",
                  borderRadius: 99,
                  background: badge.bg,
                  color: badge.fg,
                  fontSize: 12,
                  fontWeight: 600,
                  lineHeight: 1.4,
                }}
              >
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: badge.dot }} />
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
            <h3
              style={{
                marginTop: 10,
                fontSize: 13.5,
                fontWeight: 600,
                color: "var(--text1)",
                lineHeight: 1.4,
              }}
            >
              {item.inspectedOrg}
            </h3>
            <p
              style={{
                marginTop: 4,
                fontSize: 12.5,
                color: "var(--text2)",
                lineHeight: 1.5,
                display: "-webkit-box",
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: 2,
                overflow: "hidden",
              }}
            >
              {item.subject}
            </p>
            <div style={{ marginTop: 12, fontSize: 12, color: "var(--text3)", lineHeight: 1.4 }}>
              {format(new Date(item.startDate), "yyyy.MM.dd")} – {format(new Date(item.endDate), "yyyy.MM.dd")}
            </div>
            <div
              style={{
                marginTop: 8,
                display: "flex",
                justifyContent: "space-between",
                fontSize: 12,
                color: "var(--text2)",
                lineHeight: 1.4,
              }}
            >
              <span>{item.violationCount} зөрчил</span>
              <span style={{ color: "var(--color-danger)", fontWeight: 600 }}>
                {formatMoney(item.violationAmount)}
              </span>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
