import { Eye, Pencil, Trash2 } from "lucide-react";

export interface Organization {
  id: string;
  name: string;
  code: string;
  type: string;
  contactEmail: string;
  active: boolean;
}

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
  items: Organization[];
  onView: (item: Organization) => void;
  onEdit?: (item: Organization) => void;
  onDelete?: (item: Organization) => void;
}

export default function OrganizationList({ items, onView, onEdit, onDelete }: Props) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="striped-table">
        <thead>
          <tr>
            <th>Нэр</th>
            <th>Код</th>
            <th>Төрөл</th>
            <th>И-мэйл</th>
            <th>Төлөв</th>
            <th style={{ width: 80 }} />
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} onClick={() => onView(item)} style={{ cursor: "pointer" }}>
              <td style={{ padding: "12px 16px", color: "var(--text1)" }}>
                {item.name}
              </td>
              <td style={{ padding: "12px 16px", fontFamily: "monospace", color: "var(--text2)", fontSize: 13 }}>
                {item.code}
              </td>
              <td style={{ padding: "12px 16px", color: "var(--text2)" }}>
                {item.type}
              </td>
              <td style={{ padding: "12px 16px", color: "var(--text2)" }}>
                {item.contactEmail}
              </td>
              <td style={{ padding: "12px 16px" }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "3px 10px",
                    borderRadius: 99,
                    fontSize: 12,
                    lineHeight: 1.4,
                    background: item.active ? "var(--pill-active-bg)" : "var(--pill-inactive-bg)",
                    color: item.active ? "var(--pill-active-fg)" : "var(--pill-inactive-fg)",
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: item.active ? "var(--pill-active-dot)" : "var(--pill-inactive-dot)",
                    }}
                  />
                  {item.active ? "Идэвхтэй" : "Идэвхгүй"}
                </span>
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
