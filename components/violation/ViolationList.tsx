import { Eye, Pencil, Trash2 } from "lucide-react";
import { formatMoney } from "@/lib/utils";
import type { ViolationRecord } from "@/lib/services/violation.service";

export type { ViolationRecord as Violation };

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
  items: ViolationRecord[];
  onView: (item: ViolationRecord) => void;
  onEdit?: (item: ViolationRecord) => void;
  onDelete?: (item: ViolationRecord) => void;
}

export default function ViolationList({ items, onView, onEdit, onDelete }: Props) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="striped-table">
        <thead>
          <tr>
            <th>Байгууллага</th>
            <th>Холбогдогч</th>
            <th>Зөрчлийн агуулга</th>
            <th style={{ textAlign: "right" }}>Мөнгөн дүн</th>
            <th>Зөрчигдсөн хууль</th>
            <th style={{ width: 80 }} />
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} onClick={() => onView(item)} style={{ cursor: "pointer" }}>
              <td style={{ padding: "12px 16px", color: "var(--text1)" }}>
                {item.inspectedOrg}
              </td>
              <td style={{ padding: "12px 16px", color: "var(--text2)" }}>
                <div style={{ color: "var(--text1)" }}>{item.offenderName}</div>
                <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 2 }}>{item.offenderPosition}</div>
              </td>
              <td style={{ padding: "12px 16px", color: "var(--text2)", maxWidth: 240, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {item.summary}
              </td>
              <td style={{ padding: "12px 16px", textAlign: "right", whiteSpace: "nowrap", color: item.amount > 0 ? "var(--color-danger)" : "var(--text3)", fontSize: 13.5 }}>
                {item.amount > 0 ? formatMoney(item.amount) : "—"}
              </td>
              <td style={{ padding: "12px 16px", color: "var(--text2)" }}>
                <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 200, color: "var(--text1)" }}>
                  {item.violatedLaw}
                </div>
                <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 2 }}>{item.article}</div>
              </td>
              <td style={{ padding: "12px 12px", textAlign: "right" }} onClick={(e) => e.stopPropagation()}>
                <div
                  className="row-actions"
                  style={{ display: "flex", gap: 4, justifyContent: "flex-end", alignItems: "center" }}
                >
                  <button onClick={() => onView(item)} style={{ ...ICON_BTN, color: "var(--text2)" }} title="Үзэх">
                    <Eye size={15} />
                  </button>
                  {onEdit && (
                    <button onClick={() => onEdit(item)} style={{ ...ICON_BTN, color: "var(--text2)" }} title="Засах">
                      <Pencil size={15} />
                    </button>
                  )}
                  {onDelete && (
                    <button onClick={() => onDelete(item)} style={{ ...ICON_BTN, color: "var(--color-danger)" }} title="Устгах">
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
