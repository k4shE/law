import { FileText, Upload } from "lucide-react";

interface Document {
  id: string;
  name: string;
  type: "directive" | "report" | "other";
  uploadedAt: string;
  url: string;
}

const TYPE_LABELS: Record<Document["type"], string> = {
  directive: "Удирдамж",
  report: "Тайлан",
  other: "Бусад",
};

interface StepDocumentsProps {
  documents: Document[];
  onUpload: () => void;
}

export default function StepDocuments({ documents, onUpload }: StepDocumentsProps) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
        <button
          onClick={onUpload}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 14px",
            fontSize: 13.5,
            fontWeight: 600,
            border: "1px solid var(--border)",
            borderRadius: 8,
            backgroundColor: "var(--card)",
            color: "var(--text2)",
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
          <Upload size={15} />
          Файл хавсаргах
        </button>
      </div>
      {documents.length === 0 ? (
        <p style={{ padding: "48px 0", textAlign: "center", fontSize: 13.5, color: "var(--text3)", margin: 0 }}>
          Хавсаргасан файл байхгүй
        </p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {documents.map((doc) => (
            <li
              key={doc.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 0",
                borderTop: "1px solid var(--border)",
              }}
            >
              <FileText size={20} style={{ color: "var(--text3)", flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "block",
                    fontSize: 13.5,
                    fontWeight: 600,
                    color: "var(--primary)",
                    textDecoration: "none",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {doc.name}
                </a>
                <span style={{ fontSize: 12, color: "var(--text3)" }}>{TYPE_LABELS[doc.type]}</span>
              </div>
              <span style={{ fontSize: 12, color: "var(--text3)", flexShrink: 0 }}>{doc.uploadedAt}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
