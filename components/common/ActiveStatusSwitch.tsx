interface ActiveStatusSwitchProps {
  active: boolean;
  onChange: (active: boolean) => void;
  disabled?: boolean;
}

export default function ActiveStatusSwitch({ active, onChange, disabled }: ActiveStatusSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={active}
      disabled={disabled}
      onClick={() => onChange(!active)}
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        height: 24,
        width: 44,
        borderRadius: 99,
        border: "none",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        backgroundColor: active ? "var(--primary)" : "var(--inputBorder)",
        transition: "background-color 150ms",
      }}
    >
      <span
        style={{
          display: "inline-block",
          height: 16,
          width: 16,
          borderRadius: "50%",
          backgroundColor: "#fff",
          boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
          transform: active ? "translateX(24px)" : "translateX(4px)",
          transition: "transform 150ms",
        }}
      />
    </button>
  );
}
