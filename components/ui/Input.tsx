import { cn } from "@/lib/utils";
import type { InputHTMLAttributes } from "react";
import { forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, error, ...rest },
  ref
) {
  return (
    <div style={{ width: "100%" }}>
      <input
        ref={ref}
        {...rest}
        className={cn("field-input", error && "is-error", className)}
      />
      {error && (
        <p
          style={{
            marginTop: 4,
            fontSize: 12,
            color: "var(--color-danger)",
            lineHeight: 1.4,
          }}
        >
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;
