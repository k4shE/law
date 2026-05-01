import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

interface Option {
  value: string;
  label: string;
}

interface HeaderSelectProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  width?: number;
  maxWidth?: number;
}

export default function HeaderSelect({
  options,
  value,
  onChange,
  placeholder = "Сонгох",
  width,
  maxWidth,
}: HeaderSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const selected = options.find((o) => o.value === value);
  const display = selected?.label ?? placeholder;

  return (
    <div ref={ref} style={{ position: "relative", width, maxWidth }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          width: "100%",
          height: 32,
          padding: "0 10px 0 12px",
          border: "1px solid var(--border)",
          borderRadius: 7,
          backgroundColor: "var(--inputBg)",
          color: "var(--text1)",
          fontSize: 13,
          fontWeight: 400,
          lineHeight: 1.4,
          fontFamily: '"DM Sans", sans-serif',
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
          transition: "border-color 100ms, background-color 100ms",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--primary)";
          (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--navHoverBg)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
        }}
      >
        <span
          style={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {display}
        </span>
        <ChevronDown
          size={14}
          style={{
            color: "var(--text3)",
            flexShrink: 0,
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 150ms",
          }}
        />
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 4px)",
            left: 0,
            minWidth: "100%",
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            boxShadow: "var(--shadow-modal)",
            zIndex: 60,
            padding: 4,
            maxHeight: 280,
            overflowY: "auto",
          }}
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  textAlign: "left",
                  background: active ? "var(--primary)" : "transparent",
                  color: active ? "#fff" : "var(--text1)",
                  border: "none",
                  borderRadius: 6,
                  fontSize: 13,
                  fontWeight: active ? 500 : 400,
                  lineHeight: 1.4,
                  cursor: "pointer",
                  fontFamily: '"DM Sans", sans-serif',
                  whiteSpace: "nowrap",
                  transition: "background 80ms",
                }}
                onMouseEnter={(e) => {
                  if (!active) (e.currentTarget as HTMLButtonElement).style.background = "var(--navHoverBg)";
                }}
                onMouseLeave={(e) => {
                  if (!active) (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
