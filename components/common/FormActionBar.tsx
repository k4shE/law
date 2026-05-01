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
        borderTop: "1px solid var(--border)",
      }}
    >
      <button
        type="button"
        onClick={onCancel}
        style={{
          height: 38,
          padding: "0 18px",
          border: "1px solid var(--border)",
          borderRadius: 7,
          backgroundColor: "var(--card)",
          color: "var(--text2)",
          fontSize: 13.5,
          fontWeight: 600,
          lineHeight: 1.4,
          cursor: "pointer",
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
          borderRadius: 7,
          backgroundColor: "var(--primary)",
          color: "#fff",
          fontSize: 13.5,
          fontWeight: 600,
          lineHeight: 1.4,
          opacity: isSubmitting ? 0.6 : 1,
          cursor: isSubmitting ? "not-allowed" : "pointer",
          transition: "background-color 100ms, opacity 100ms",
        }}
        onMouseEnter={(e) => {
          if (!isSubmitting) (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--primaryH)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--primary)";
        }}
      >
        {isSubmitting ? "Хадгалж байна..." : submitLabel}
      </button>
    </div>
  );
}
