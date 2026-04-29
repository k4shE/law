import { useRouter } from "next/router";
import { ChevronLeft } from "lucide-react";

interface FormPageProps {
  title: string;
  description?: string;
  backHref?: string;
  children: React.ReactNode;
  maxWidth?: number;
}

export default function FormPage({
  title,
  description,
  backHref,
  children,
  maxWidth = 720,
}: FormPageProps) {
  const router = useRouter();

  function handleBack() {
    if (backHref) router.push(backHref);
    else router.back();
  }

  return (
    <div>
      {/* Page header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <button
          onClick={handleBack}
          title="Буцах"
          style={{
            width: 34,
            height: 34,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid var(--color-border)",
            borderRadius: 20,
            backgroundColor: "#fff",
            color: "var(--color-text-secondary)",
            cursor: "pointer",
            flexShrink: 0,
            transition: "border-color 100ms, color 100ms",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--color-primary)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--color-primary)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--color-border)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-secondary)";
          }}
        >
          <ChevronLeft size={17} />
        </button>

        <div>
          <h2
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: 22,
              fontWeight: 400,
              color: "var(--color-text-primary)",
              margin: 0,
              lineHeight: 1.25,
            }}
          >
            {title}
          </h2>
          {description && (
            <p
              style={{
                margin: "3px 0 0",
                fontSize: 13,
                color: "var(--color-text-muted)",
                fontFamily: '"IBM Plex Sans", sans-serif',
              }}
            >
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Card */}
      <div
        style={{
          maxWidth,
          margin: "0 auto",
          backgroundColor: "#fff",
          border: "1px solid var(--color-border)",
          borderRadius: 10,
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
          padding: "28px 32px",
        }}
      >
        {children}
      </div>
    </div>
  );
}
