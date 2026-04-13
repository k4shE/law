interface ListHeaderProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

export default function ListHeader({ title, description, actions }: ListHeaderProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 20,
        gap: 16,
      }}
    >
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
              marginTop: 3,
              fontSize: 13,
              color: "var(--color-text-muted)",
              fontFamily: '"IBM Plex Sans", sans-serif',
              margin: "3px 0 0",
            }}
          >
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          {actions}
        </div>
      )}
    </div>
  );
}
