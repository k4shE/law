import { cn } from "@/lib/utils";
import type { LabelHTMLAttributes } from "react";

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export default function Label({ children, required, className, ...rest }: LabelProps) {
  return (
    <label {...rest} className={cn("field-label", className)}>
      {children}
      {required && <span style={{ marginLeft: 4, color: "var(--color-danger)" }}>*</span>}
    </label>
  );
}
