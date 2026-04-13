import { cn } from "@/lib/utils";
import type { LabelHTMLAttributes } from "react";

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export default function Label({ children, required, className, ...rest }: LabelProps) {
  return (
    <label {...rest} className={cn("block text-sm font-medium text-gray-700 mb-1", className)}>
      {children}
      {required && <span className="ml-1 text-red-500">*</span>}
    </label>
  );
}
