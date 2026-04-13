interface FormActionBarProps {
  onCancel: () => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
  submitLabel?: string;
}

export default function FormActionBar({ onCancel, onSubmit, isSubmitting, submitLabel = "Хадгалах" }: FormActionBarProps) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "flex-end",
        gap: 10,
        marginTop: 28,
        paddingTop: 20,
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <button
        type="button"
        onClick={onCancel}
        style={{
          height: 38,
          padding: "0 18px",
          border: "1px solid var(--color-border)",
          borderRadius: 20,
          backgroundColor: "#fff",
          color: "var(--color-text-secondary)",
          fontSize: 13,
          fontWeight: 500,
          fontFamily: '"IBM Plex Sans", sans-serif',
          cursor: "pointer",
        }}
      >
        Болих
      </button>
      <button
        type="button"
        onClick={onSubmit}
        disabled={isSubmitting}
        style={{
          height: 38,
          padding: "0 18px",
          border: "none",
          borderRadius: 20,
          backgroundColor: isSubmitting ? "#8fa8c8" : "var(--color-primary)",
          color: "#fff",
          fontSize: 13,
          fontWeight: 500,
          fontFamily: '"IBM Plex Sans", sans-serif',
          cursor: isSubmitting ? "not-allowed" : "pointer",
          transition: "background-color 100ms",
        }}
      >
        {isSubmitting ? "Хадгалж байна..." : submitLabel}
      </button>
    </div>
  );
}
