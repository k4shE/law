import { useRouter } from "next/router";
import { ChevronLeft } from "lucide-react";

interface FormPageProps {
  title: string;
  description?: string;
  backHref?: string;
  children: React.ReactNode;
  maxWidth?: number;
  /** Header-bar slot for primary actions (e.g. Edit button on a view page). */
  actions?: React.ReactNode;
}

export default function FormPage({
  title,
  description,
  backHref,
  children,
  maxWidth,
  actions,
}: FormPageProps) {
  const router = useRouter();

  function handleBack() {
    if (backHref) router.push(backHref);
    else router.back();
  }

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        <button
          onClick={handleBack}
          title="Буцах"
          style={{
            width: 34,
            height: 34,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid var(--border)",
            borderRadius: 7,
            backgroundColor: "var(--card)",
            color: "var(--text2)",
            cursor: "pointer",
            flexShrink: 0,
            transition: "border-color 100ms, color 100ms",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--primary)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--primary)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--text2)";
          }}
        >
          <ChevronLeft size={17} />
        </button>

        <div style={{ flex: 1, minWidth: 0 }}>
          <h2
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: "var(--text1)",
              margin: 0,
              lineHeight: 1.3,
              letterSpacing: 0,
            }}
          >
            {title}
          </h2>
          {description && (
            <p
              style={{
                margin: "3px 0 0",
                fontSize: 13,
                color: "var(--text3)",
                lineHeight: 1.5,
              }}
            >
              {description}
            </p>
          )}
        </div>
        {actions && <div style={{ display: "flex", alignItems: "center", gap: 8 }}>{actions}</div>}
      </div>

      <div
        style={{
          width: "100%",
          maxWidth: maxWidth ?? "100%",
          margin: maxWidth ? "0 auto" : 0,
          backgroundColor: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: 12,
          boxShadow: "var(--shadow-card)",
          padding: "28px 32px",
        }}
      >
        {children}
      </div>
    </div>
  );
}
