import { Eye, Pencil, Trash2 } from "lucide-react";
import { ROLE_LABEL } from "@/lib/admin-access";
import type { UserRecord } from "@/lib/services/user.service";
import type { UserRole } from "@/lib/auth-store";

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
  items: UserRecord[];
  onView: (item: UserRecord) => void;
  onEdit?: (item: UserRecord) => void;
  onDelete?: (item: UserRecord) => void;
}

export default function UserList({ items, onView, onEdit, onDelete }: Props) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="striped-table">
        <thead>
          <tr>
            <th>Нэвтрэх нэр</th>
            <th>Бүтэн нэр</th>
            <th>И-мэйл</th>
            <th>Эрх</th>
            <th>Байгууллага</th>
            <th>Төлөв</th>
            <th style={{ width: 80 }} />
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} onClick={() => onView(item)} style={{ cursor: "pointer" }}>
              <td style={{ padding: "12px 16px", fontFamily: "monospace", color: "var(--text1)", fontSize: 13 }}>
                {item.username}
              </td>
              <td style={{ padding: "12px 16px", color: "var(--text1)" }}>
                {item.fullName}
              </td>
              <td style={{ padding: "12px 16px", color: "var(--text2)", fontSize: 13 }}>
                {item.email ?? <span style={{ color: "var(--text3)" }}>—</span>}
              </td>
              <td style={{ padding: "12px 16px", color: "var(--text2)" }}>
                {ROLE_LABEL[item.role as UserRole] ?? item.role}
              </td>
              <td style={{ padding: "12px 16px", color: "var(--text2)" }}>
                {item.organization?.code ?? "—"}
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
