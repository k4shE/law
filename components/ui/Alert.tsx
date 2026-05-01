import { AlertCircle, CheckCircle, Info } from "lucide-react";

type AlertVariant = "info" | "success" | "error";

interface AlertProps {
  variant?: AlertVariant;
  message: string;
}

const VARIANT_VARS: Record<AlertVariant, { bg: string; fg: string; border: string; icon: React.ReactNode }> = {
  info: {
    bg: "var(--color-primary-light)",
    fg: "var(--color-primary)",
    border: "var(--color-primary-light)",
    icon: <Info size={16} />,
  },
  success: {
    bg: "var(--color-success-light)",
    fg: "var(--color-success)",
    border: "var(--color-success-light)",
    icon: <CheckCircle size={16} />,
  },
  error: {
    bg: "var(--color-danger-light)",
    fg: "var(--color-danger)",
    border: "var(--color-danger-light)",
    icon: <AlertCircle size={16} />,
  },
};

export default function Alert({ variant = "info", message }: AlertProps) {
  const v = VARIANT_VARS[variant];
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 14px",
        borderRadius: 8,
        border: `1px solid ${v.border}`,
        backgroundColor: v.bg,
        color: v.fg,
        fontSize: 13.5,
        fontWeight: 500,
        lineHeight: 1.4,
      }}
    >
      {v.icon}
      <span>{message}</span>
    </div>
  );
}
