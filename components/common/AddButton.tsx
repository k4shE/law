import { Plus } from "lucide-react";

interface AddButtonProps {
  label?: string;
  onClick: () => void;
}

export default function AddButton({ label = "Нэмэх", onClick }: AddButtonProps) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        height: 36,
        padding: "0 16px",
        backgroundColor: "var(--primary)",
        color: "#fff",
        border: "none",
        borderRadius: 7,
        fontSize: 13,
        fontWeight: 600,
        lineHeight: 1.4,
        cursor: "pointer",
        transition: "background-color 100ms",
        whiteSpace: "nowrap",
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--primaryH)"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--primary)"; }}
    >
      <Plus size={15} strokeWidth={2.5} />
      {label}
    </button>
  );
}
