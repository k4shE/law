import { format } from "date-fns";
import { Pencil, Trash2 } from "lucide-react";
import { inspectionTypeLabel, type InspectionType } from "@/lib/status";
import type { InspectionPlanRecord } from "@/lib/services/inspection-plan.service";

export type { InspectionPlanRecord as InspectionPlan };

const TYPE_BADGE: Record<InspectionType, { bg: string; color: string }> = {
  planned:     { bg: "#E8EDF5", color: "#1B3A6B" },
  preventive:  { bg: "#E6F4ED", color: "#1A7A4A" },
  performance: { bg: "#FDF3DC", color: "#B45E0C" },
  unplanned:   { bg: "#FDECEA", color: "#C0392B" },
};

const TH_STYLE: React.CSSProperties = {
  padding: "0 16px",
  textAlign: "left",
  fontFamily: '"IBM Plex Sans", sans-serif',
  fontSize: 12,
  fontWeight: 500,
  color: "var(--color-text-secondary)",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  whiteSpace: "nowrap",
};

interface Props {
  items: InspectionPlanRecord[];
  onEdit: (item: InspectionPlanRecord) => void;
  onDelete: (item: InspectionPlanRecord) => void;
}

export default function InspectionPlanList({ items, onEdit, onDelete }: Props) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
        <thead>
          <tr style={{ background: "#F0F3F8", height: 40 }}>
            <th style={TH_STYLE}>№</th>
            <th style={TH_STYLE}>Ангилал</th>
            <th style={TH_STYLE}>Сэдвийн нэр</th>
            <th style={TH_STYLE}>Хамрах хүрээ</th>
            <th style={TH_STYLE}>Хугацаа</th>
            <th style={TH_STYLE}>Хариуцах нэгж</th>
            <th style={{ ...TH_STYLE, width: 80, textAlign: "right" }}>Биелэлт</th>
            <th style={{ width: 80 }} />
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => {
            const badge = TYPE_BADGE[item.category] ?? { bg: "#f0f0f0", color: "#555" };
            return (
              <tr
                key={item.id}
                className="table-row-hover"
                style={{
                  height: 48,
                  borderBottom: "1px solid var(--color-border)",
                  backgroundColor: i % 2 === 0 ? "#fff" : "#FAFBFC",
                  transition: "background-color 100ms",
                }}
                onMouseEnter={(e) => {
                  const row = e.currentTarget;
                  row.style.backgroundColor = "var(--color-primary-light)";
                  row.querySelector<HTMLElement>(".row-actions")!.style.opacity = "1";
                }}
                onMouseLeave={(e) => {
                  const row = e.currentTarget;
                  row.style.backgroundColor = i % 2 === 0 ? "#fff" : "#FAFBFC";
                  row.querySelector<HTMLElement>(".row-actions")!.style.opacity = "0";
                }}
              >
                <td style={{ padding: "0 16px", color: "var(--color-text-muted)", fontFamily: "monospace" }}>
                  {item.number}
                </td>
                <td style={{ padding: "0 16px" }}>
                  <span
                    style={{
                      backgroundColor: badge.bg,
                      color: badge.color,
                      borderRadius: 999,
                      padding: "3px 10px",
                      fontSize: 11,
                      fontWeight: 500,
                    }}
                  >
                    {inspectionTypeLabel(item.category)}
                  </span>
                </td>
                <td style={{ padding: "0 16px", fontWeight: 500, color: "var(--color-text-primary)", maxWidth: 220, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {item.subject}
                </td>
                <td style={{ padding: "0 16px", color: "var(--color-text-secondary)", maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {item.scope}
                </td>
                <td style={{ padding: "0 16px", color: "var(--color-text-secondary)", whiteSpace: "nowrap" }}>
                  {format(new Date(item.startDate), "yyyy.MM.dd")} –{" "}
                  {format(new Date(item.endDate), "yyyy.MM.dd")}
                </td>
                <td style={{ padding: "0 16px", color: "var(--color-text-secondary)" }}>
                  {item.responsibleUnit}
                </td>
                <td style={{ padding: "0 16px", textAlign: "right" }}>
                  <span
                    style={{
                      color: item.completionPct === 100 ? "var(--color-success)" : item.completionPct > 0 ? "var(--color-warning)" : "var(--color-text-muted)",
                      fontWeight: 500,
                      fontFamily: "monospace",
                      fontSize: 13,
                    }}
                  >
                    {item.completionPct}%
                  </span>
                </td>
                <td style={{ padding: "0 12px", textAlign: "right" }}>
                  <div
                    className="row-actions"
                    style={{ display: "flex", gap: 4, justifyContent: "flex-end", opacity: 0, transition: "opacity 100ms" }}
                  >
                    <button
                      onClick={() => onEdit(item)}
                      style={{ width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", border: "none", background: "transparent", borderRadius: 6, cursor: "pointer", color: "var(--color-text-secondary)" }}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => onDelete(item)}
                      style={{ width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", border: "none", background: "transparent", borderRadius: 6, cursor: "pointer", color: "var(--color-danger)" }}
                    >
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
