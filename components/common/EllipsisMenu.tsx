import { useState, useRef, useEffect } from "react";
import { MoreVertical } from "lucide-react";

interface MenuItem {
  label: string;
  onClick: () => void;
  danger?: boolean;
}

interface EllipsisMenuProps {
  items: MenuItem[];
}

export default function EllipsisMenu({ items }: EllipsisMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          padding: 4,
          borderRadius: 6,
          border: "none",
          background: "transparent",
          color: "var(--text3)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background-color 100ms, color 100ms",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--navHoverBg)";
          (e.currentTarget as HTMLButtonElement).style.color = "var(--text1)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
          (e.currentTarget as HTMLButtonElement).style.color = "var(--text3)";
        }}
      >
        <MoreVertical size={16} />
      </button>
      {open && (
        <div
          style={{
            position: "absolute",
            right: 0,
            marginTop: 4,
            width: 160,
            backgroundColor: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            boxShadow: "var(--shadow-modal)",
            zIndex: 10,
            overflow: "hidden",
          }}
        >
          {items.map((item) => (
            <button
              key={item.label}
              onClick={() => { item.onClick(); setOpen(false); }}
              style={{
                width: "100%",
                textAlign: "left",
                padding: "8px 14px",
                fontSize: 13,
                fontWeight: 500,
                lineHeight: 1.4,
                background: "transparent",
                border: "none",
                cursor: "pointer",
                color: item.danger ? "var(--color-danger)" : "var(--text2)",
                transition: "background-color 80ms",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--navHoverBg)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent"; }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
