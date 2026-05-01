import { format } from "date-fns";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { inspectionTypeLabel, type InspectionType } from "@/lib/status";
import { formatMoney } from "@/lib/utils";
import type { InspectionRecord } from "@/lib/services/inspection.service";

export type { InspectionRecord as Inspection };

const TYPE_BADGE: Record<InspectionType, { dot: string; color: string }> = {
  planned:     { dot: "var(--badge-blue-dot)",   color: "var(--badge-blue-fg)" },
  preventive:  { dot: "var(--badge-orange-dot)", color: "var(--badge-orange-fg)" },
  performance: { dot: "var(--badge-green-dot)",  color: "var(--badge-green-fg)" },
  unplanned:   { dot: "var(--badge-purple-dot)", color: "var(--badge-purple-fg)" },
};

const ICON_BTN: React.CSSProperties = {
  width: 28,
  height: 28,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  border: "none",
  background: "transparent",
  borderRadius: 6,
  cursor: "pointer",
};

interface Props {
  items: InspectionRecord[];
  onView: (item: InspectionRecord) => void;
  onEdit: (item: InspectionRecord) => void;
  onDelete: (item: InspectionRecord) => void;
}

export default function InspectionList({ items, onView, onEdit, onDelete }: Props) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="striped-table">
        <thead>
          <tr>
            <th>Байгууллага</th>
            <th>Төрөл</th>
            <th>Сэдэв</th>
            <th>Хугацаа</th>
            <th>Ахлагч</th>
            <th style={{ textAlign: "right" }}>Мөнгөн дүн</th>
            <th style={{ width: 100 }} />
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const badge = TYPE_BADGE[item.type] ?? { dot: "var(--text3)", color: "var(--text2)" };
            return (
              <tr key={item.id} onClick={() => onView(item)} style={{ cursor: "pointer" }}>
                <td style={{ padding: "12px 16px", color: "var(--text1)" }}>
                  {item.inspectedOrg}
                </td>
                <td style={{ padding: "12px 16px" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: badge.color, fontSize: 12.5, whiteSpace: "nowrap" }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: badge.dot, flexShrink: 0 }} />
                    {inspectionTypeLabel(item.type)}
                  </span>
                </td>
                <td style={{ padding: "12px 16px", color: "var(--text2)", maxWidth: 240, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {item.subject}
                </td>
                <td style={{ padding: "12px 16px", color: "var(--text2)", whiteSpace: "nowrap" }}>
                  {format(new Date(item.startDate), "yyyy.MM.dd")} – {format(new Date(item.endDate), "yyyy.MM.dd")}
                </td>
                <td style={{ padding: "12px 16px", color: "var(--text2)" }}>
                  {item.teamLeader}
                </td>
                <td style={{ padding: "12px 16px", textAlign: "right", whiteSpace: "nowrap", color: item.violationAmount > 0 ? "var(--color-danger)" : "var(--text3)", fontSize: 13.5 }}>
                  {item.violationAmount > 0 ? formatMoney(item.violationAmount) : "—"}
                </td>
                <td style={{ padding: "12px 12px", textAlign: "right" }} onClick={(e) => e.stopPropagation()}>
                  <div
                    className="row-actions"
                    style={{ display: "flex", gap: 4, justifyContent: "flex-end", alignItems: "center" }}
                  >
                    <button onClick={() => onView(item)} style={{ ...ICON_BTN, color: "var(--text2)" }} title="Үзэх">
                      <Eye size={15} />
                    </button>
                    <button onClick={() => onEdit(item)} style={{ ...ICON_BTN, color: "var(--text2)" }} title="Засах">
                      <Pencil size={15} />
                    </button>
                    <button onClick={() => onDelete(item)} style={{ ...ICON_BTN, color: "var(--color-danger)" }} title="Устгах">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
