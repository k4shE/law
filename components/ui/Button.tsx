import type { ButtonHTMLAttributes, CSSProperties } from "react";
import { useState } from "react";

type Variant = "primary" | "secondary" | "danger" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const SIZE_STYLES: Record<Size, CSSProperties> = {
  sm: { padding: "6px 12px", fontSize: 12, height: 30 },
  md: { padding: "8px 16px", fontSize: 13.5, height: 36 },
  lg: { padding: "10px 20px", fontSize: 15, height: 42 },
};

function getVariantStyles(variant: Variant, hover: boolean): CSSProperties {
  switch (variant) {
    case "primary":
      return {
        backgroundColor: hover ? "var(--primaryH)" : "var(--primary)",
        color: "#fff",
        border: "1px solid transparent",
      };
    case "secondary":
      return {
        backgroundColor: "var(--card)",
        color: "var(--text2)",
        border: `1px solid ${hover ? "var(--primary)" : "var(--border)"}`,
      };
    case "danger":
      return {
        backgroundColor: hover ? "#a73223" : "var(--color-danger)",
        color: "#fff",
        border: "1px solid transparent",
      };
    case "ghost":
      return {
        backgroundColor: hover ? "var(--navHoverBg)" : "transparent",
        color: "var(--text2)",
        border: "1px solid transparent",
      };
  }
}

export default function Button({
  variant = "primary",
  size = "md",
  disabled,
  children,
  style,
  ...rest
}: ButtonProps) {
  const [hover, setHover] = useState(false);
  return (
    <button
      {...rest}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        fontWeight: 600,
        lineHeight: 1.4,
        borderRadius: 8,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "background-color 120ms, border-color 120ms, color 120ms",
        ...SIZE_STYLES[size],
        ...getVariantStyles(variant, hover && !disabled),
        ...style,
      }}
    >
      {children}
    </button>
  );
}
