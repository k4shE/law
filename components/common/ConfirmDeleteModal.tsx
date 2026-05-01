import ModalShell from "./ModalShell";

interface ConfirmDeleteModalProps {
  itemName: string;
  onConfirm: () => void;
  onCancel: () => void;
  isDeleting?: boolean;
}

export default function ConfirmDeleteModal({
  itemName,
  onConfirm,
  onCancel,
  isDeleting,
}: ConfirmDeleteModalProps) {
  return (
    <ModalShell title="Устгах баталгаажуулалт" onClose={onCancel} size="sm">
      <p
        style={{
          fontSize: 13.5,
          color: "var(--text2)",
          lineHeight: 1.6,
          margin: 0,
        }}
      >
        <span style={{ fontWeight: 600, color: "var(--text1)" }}>{itemName}</span>
        -г устгахдаа итгэлтэй байна уу? Энэ үйлдлийг буцаах боломжгүй.
      </p>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 24 }}>
        <button
          onClick={onCancel}
          style={{
            height: 34,
            padding: "0 16px",
            fontSize: 13,
            fontWeight: 600,
            color: "var(--text2)",
            backgroundColor: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 7,
            cursor: "pointer",
            transition: "border-color 100ms",
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--text2)"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)"; }}
        >
          Болих
        </button>
        <button
          onClick={onConfirm}
          disabled={isDeleting}
          style={{
            height: 34,
            padding: "0 16px",
            fontSize: 13,
            fontWeight: 600,
            color: "#fff",
            backgroundColor: "var(--color-danger)",
            border: "none",
            borderRadius: 7,
            cursor: isDeleting ? "default" : "pointer",
            opacity: isDeleting ? 0.6 : 1,
          }}
        >
          {isDeleting ? "Устгаж байна..." : "Устгах"}
        </button>
      </div>
    </ModalShell>
  );
}
