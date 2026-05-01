import { LayoutList, LayoutGrid } from "lucide-react";

type ViewMode = "list" | "grid";

interface ViewToggleProps {
  view: ViewMode;
  onChange: (view: ViewMode) => void;
}

export default function ViewToggle({ view, onChange }: ViewToggleProps) {
  return (
    <div style={{ display: "flex", border: "1px solid var(--border)", borderRadius: 7, overflow: "hidden", backgroundColor: "var(--card)" }}>
      {(["list", "grid"] as ViewMode[]).map((v) => {
        const active = view === v;
        const Icon = v === "list" ? LayoutList : LayoutGrid;
        return (
          <button
            key={v}
            onClick={() => onChange(v)}
            title={v === "list" ? "Жагсаалт" : "Хүснэгт"}
            style={{
              width: 36,
              height: 36,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "none",
              backgroundColor: active ? "var(--primary)" : "transparent",
              color: active ? "#fff" : "var(--text3)",
              cursor: "pointer",
              transition: "background-color 100ms, color 100ms",
            }}
          >
            <Icon size={16} />
          </button>
        );
      })}
    </div>
  );
}
