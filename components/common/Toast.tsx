import { useEffect } from "react";
import { CheckCircle, XCircle, X } from "lucide-react";

export type ToastType = "success" | "error";

interface ToastProps {
  message: string;
  type: ToastType;
  onDismiss: () => void;
  duration?: number;
}

export default function Toast({ message, type, onDismiss, duration = 3000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [onDismiss, duration]);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 16px",
        borderRadius: 8,
        boxShadow: "var(--shadow-modal)",
        color: "#fff",
        fontSize: 13.5,
        fontWeight: 500,
        lineHeight: 1.4,
        backgroundColor:
          type === "success" ? "var(--color-success)" : "var(--color-danger)",
      }}
    >
      {type === "success" ? <CheckCircle size={20} /> : <XCircle size={20} />}
      <span>{message}</span>
      <button
        onClick={onDismiss}
        style={{
          marginLeft: 6,
          background: "transparent",
          border: "none",
          color: "#fff",
          cursor: "pointer",
          opacity: 0.85,
          display: "flex",
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "0.85"; }}
      >
        <X size={16} />
      </button>
    </div>
  );
}
