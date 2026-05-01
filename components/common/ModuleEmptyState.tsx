import { FileSearch } from "lucide-react";

interface ModuleEmptyStateProps {
  title?: string;
  description?: string;
  action?: React.ReactNode;
}

export default function ModuleEmptyState({
  title = "Мэдээлэл байхгүй",
  description = "Одоогоор бүртгэгдсэн мэдээлэл байхгүй байна.",
  action,
}: ModuleEmptyStateProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 20px",
        textAlign: "center",
      }}
    >
      <FileSearch size={48} style={{ color: "var(--text3)", marginBottom: 16 }} />
      <h3
        style={{
          fontSize: 16,
          fontWeight: 600,
          color: "var(--text1)",
          margin: 0,
          lineHeight: 1.4,
        }}
      >
        {title}
      </h3>
      <p
        style={{
          marginTop: 4,
          fontSize: 13.5,
          color: "var(--text3)",
          lineHeight: 1.5,
        }}
      >
        {description}
      </p>
      {action && <div style={{ marginTop: 16 }}>{action}</div>}
    </div>
  );
}
