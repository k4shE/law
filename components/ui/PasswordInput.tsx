import { Eye, EyeOff } from "lucide-react";
import { forwardRef, useState, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  error?: string;
}

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(
  { className, error, ...rest },
  ref,
) {
  const [shown, setShown] = useState(false);
  return (
    <div style={{ width: "100%" }}>
      <div style={{ position: "relative", width: "100%" }}>
        <input
          ref={ref}
          type={shown ? "text" : "password"}
          {...rest}
          className={cn("field-input", error && "is-error", className)}
          style={{ paddingRight: 36, ...(rest.style ?? {}) }}
        />
        <button
          type="button"
          tabIndex={-1}
          aria-label={shown ? "Нууц үг нуух" : "Нууц үг харуулах"}
          onClick={() => setShown((s) => !s)}
          style={{
            position: "absolute",
            right: 6,
            top: "50%",
            transform: "translateY(-50%)",
            width: 28,
            height: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "transparent",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
            color: "var(--text3)",
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--text1)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--text3)")}
        >
          {shown ? <EyeOff size={15} /> : <Eye size={15} />}
        </button>
      </div>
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

export default PasswordInput;
