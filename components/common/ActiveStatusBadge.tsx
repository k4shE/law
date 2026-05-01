interface ActiveStatusBadgeProps {
  active: boolean;
}

export default function ActiveStatusBadge({ active }: ActiveStatusBadgeProps) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "3px 10px",
        borderRadius: 99,
        fontSize: 12,
        fontWeight: 600,
        lineHeight: 1.4,
        background: active ? "var(--pill-active-bg)" : "var(--pill-inactive-bg)",
        color: active ? "var(--pill-active-fg)" : "var(--pill-inactive-fg)",
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: active ? "var(--pill-active-dot)" : "var(--pill-inactive-dot)",
        }}
      />
      {active ? "Идэвхтэй" : "Идэвхгүй"}
    </span>
  );
}
