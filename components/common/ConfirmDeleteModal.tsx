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
          fontSize: 14,
          color: "var(--color-text-secondary)",
          fontFamily: '"IBM Plex Sans", sans-serif',
          lineHeight: 1.6,
          margin: 0,
        }}
      >
        <span style={{ fontWeight: 500, color: "var(--color-text-primary)" }}>{itemName}</span>-г устгахдаа
        итгэлтэй байна уу? Энэ үйлдлийг буцаах боломжгүй.
      </p>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 24 }}>
        <button
          onClick={onCancel}
          style={{
            height: 34,
            padding: "0 16px",
            fontSize: 13,
            fontFamily: '"IBM Plex Sans", sans-serif',
            fontWeight: 500,
            color: "var(--color-text-secondary)",
            backgroundColor: "#fff",
            border: "1px solid var(--color-border)",
            borderRadius: 20,
            cursor: "pointer",
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--color-text-secondary)"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--color-border)"; }}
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
            fontFamily: '"IBM Plex Sans", sans-serif',
            fontWeight: 500,
            color: "#fff",
            backgroundColor: "var(--color-danger)",
            border: "none",
            borderRadius: 20,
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
