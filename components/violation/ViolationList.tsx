import { Pencil, Trash2 } from "lucide-react";
import { formatMoney } from "@/lib/utils";
import type { ViolationRecord } from "@/lib/services/violation.service";

export type { ViolationRecord as Violation };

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
  items: ViolationRecord[];
  onEdit: (item: ViolationRecord) => void;
  onDelete: (item: ViolationRecord) => void;
}

export default function ViolationList({ items, onEdit, onDelete }: Props) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
        <thead>
          <tr style={{ background: "#F0F3F8", height: 40 }}>
            <th style={TH_STYLE}>Байгууллага</th>
            <th style={TH_STYLE}>Холбогдогч</th>
            <th style={TH_STYLE}>Зөрчлийн агуулга</th>
            <th style={{ ...TH_STYLE, textAlign: "right" }}>Мөнгөн дүн</th>
            <th style={TH_STYLE}>Зөрчигдсэн хууль</th>
            <th style={{ width: 80 }} />
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr
              key={item.id}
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
              <td style={{ padding: "0 16px", fontWeight: 500, color: "var(--color-text-primary)" }}>
                {item.inspectedOrg}
              </td>
              <td style={{ padding: "0 16px", color: "var(--color-text-secondary)" }}>
                <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{item.offenderPosition}</div>
                <div style={{ fontWeight: 500, color: "var(--color-text-primary)" }}>{item.offenderName}</div>
              </td>
              <td style={{ padding: "0 16px", color: "var(--color-text-secondary)", maxWidth: 240, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {item.summary}
              </td>
              <td style={{ padding: "0 16px", textAlign: "right", fontFamily: "monospace", color: "var(--color-accent)", fontWeight: 500, whiteSpace: "nowrap" }}>
                {item.amount > 0 ? formatMoney(item.amount) : "—"}
              </td>
              <td style={{ padding: "0 16px", color: "var(--color-text-secondary)" }}>
                <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 200 }}>
                  {item.violatedLaw}
                </div>
                <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{item.article}</div>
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
          ))}
        </tbody>
      </table>
    </div>
  );
}
