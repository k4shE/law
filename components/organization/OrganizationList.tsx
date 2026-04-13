import { Pencil, Trash2 } from "lucide-react";

export interface Organization {
  id: string;
  name: string;
  code: string;
  type: string;
  contactEmail: string;
  active: boolean;
}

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
  items: Organization[];
  onEdit: (item: Organization) => void;
  onDelete: (item: Organization) => void;
}

export default function OrganizationList({ items, onEdit, onDelete }: Props) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
        <thead>
          <tr style={{ background: "#F0F3F8", height: 40 }}>
            <th style={TH_STYLE}>Нэр</th>
            <th style={TH_STYLE}>Код</th>
            <th style={TH_STYLE}>Төрөл</th>
            <th style={TH_STYLE}>И-мэйл</th>
            <th style={TH_STYLE}>Төлөв</th>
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
                {item.name}
              </td>
              <td style={{ padding: "0 16px", fontFamily: "monospace", color: "var(--color-text-secondary)", fontSize: 13 }}>
                {item.code}
              </td>
              <td style={{ padding: "0 16px", color: "var(--color-text-secondary)" }}>
                {item.type}
              </td>
              <td style={{ padding: "0 16px", color: "var(--color-text-secondary)" }}>
                {item.contactEmail}
              </td>
              <td style={{ padding: "0 16px" }}>
                <span
                  style={{
                    backgroundColor: item.active ? "var(--color-success-light)" : "#F3F4F6",
                    color: item.active ? "var(--color-success)" : "var(--color-text-muted)",
                    borderRadius: 999,
                    padding: "3px 10px",
                    fontSize: 11,
                    fontWeight: 500,
                  }}
                >
                  {item.active ? "Идэвхтэй" : "Идэвхгүй"}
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
          ))}
        </tbody>
      </table>
    </div>
  );
}
