import type { ReactNode } from "react";

interface Props {
  label: string;
  children?: ReactNode;
  /** Use when the value is a long-form text block. Renders as multi-line. */
  multiline?: boolean;
}

/**
 * Read-only counterpart to <Label> + <Input>. Use inside <FormSection> to render
 * a record's fields without making the user think they can edit them.
 */
export default function DetailField({ label, children, multiline }: Props) {
  const empty = children === null || children === undefined || children === "";
  return (
    <div>
      <div
        style={{
          fontSize: 12,
          fontWeight: 500,
          color: "var(--text3)",
          marginBottom: 6,
          textTransform: "uppercase",
          letterSpacing: "0.04em",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 13.5,
          color: empty ? "var(--text3)" : "var(--text1)",
          lineHeight: 1.5,
          whiteSpace: multiline ? "pre-wrap" : "normal",
          wordBreak: multiline ? "break-word" : "normal",
          minHeight: 20,
        }}
      >
        {empty ? "—" : children}
      </div>
    </div>
  );
}
