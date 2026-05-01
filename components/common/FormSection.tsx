interface FormSectionProps {
  title: string;
  children: React.ReactNode;
  first?: boolean;
}

export default function FormSection({ title, children, first }: FormSectionProps) {
  return (
    <section style={{ marginTop: first ? 0 : 28 }}>
      <h3
        style={{
          fontSize: 12.5,
          fontWeight: 700,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "var(--primary)",
          margin: 0,
          paddingBottom: 10,
          marginBottom: 16,
          borderBottom: "1px solid var(--border)",
        }}
      >
        {title}
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {children}
      </div>
    </section>
  );
}

export function FormGrid({ children, cols = 2 }: { children: React.ReactNode; cols?: number }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        gap: 16,
      }}
    >
      {children}
    </div>
  );
}
