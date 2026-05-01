import { useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Paperclip, X, FileText, Trash2 } from "lucide-react";
import {
  listAttachments,
  deleteAttachment,
  fileUrl,
  type EntityType,
  type Attachment,
} from "@/lib/services/attachment.service";

interface Props {
  entityId?: string;
  entityType: EntityType;
  files: File[];
  onFilesChange: (files: File[]) => void;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function AttachmentField({ entityId, entityType, files, onFilesChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const qc = useQueryClient();
  const [deleting, setDeleting] = useState<string | null>(null);

  const { data: existing = [] } = useQuery<Attachment[]>({
    queryKey: ["attachments", entityId, entityType],
    queryFn: () => listAttachments(entityId!, entityType),
    enabled: !!entityId,
  });

  function handleFilePick(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []);
    onFilesChange([...files, ...picked]);
    e.target.value = "";
  }

  function removeNew(index: number) {
    onFilesChange(files.filter((_, i) => i !== index));
  }

  async function removeExisting(id: string) {
    setDeleting(id);
    try {
      await deleteAttachment(id);
      qc.invalidateQueries({ queryKey: ["attachments", entityId, entityType] });
    } finally {
      setDeleting(null);
    }
  }

  const rowStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 10px",
    borderRadius: 6,
    border: "1px solid var(--border)",
    backgroundColor: "var(--inputBg)",
    fontSize: 13,
    lineHeight: 1.4,
  };

  return (
    <section style={{ marginTop: 28 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingBottom: 10,
          marginBottom: 16,
          borderBottom: "1px solid var(--border)",
        }}
      >
        <h3
          style={{
            fontSize: 12.5,
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "var(--primary)",
            margin: 0,
          }}
        >
          Хавсралт файл
        </h3>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "5px 12px",
            fontSize: 12,
            fontWeight: 600,
            border: "1px solid var(--border)",
            borderRadius: 7,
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
          <Paperclip size={13} />
          Файл нэмэх
        </button>
        <input ref={inputRef} type="file" multiple hidden onChange={handleFilePick} />
      </div>

      {existing.length === 0 && files.length === 0 && (
        <p style={{ fontSize: 13, color: "var(--text3)", padding: "8px 0", margin: 0, lineHeight: 1.5 }}>
          Хавсаргасан файл байхгүй
        </p>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {existing.map((att) => (
          <div key={att.id} style={rowStyle}>
            <FileText size={14} style={{ color: "var(--text3)", flexShrink: 0 }} />
            <a
              href={fileUrl(att.url)}
              target="_blank"
              rel="noreferrer"
              style={{ flex: 1, color: "var(--primary)", textDecoration: "none", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
            >
              {att.originalName}
            </a>
            <span style={{ color: "var(--text3)", flexShrink: 0 }}>
              {formatSize(att.size)}
            </span>
            <button
              type="button"
              onClick={() => removeExisting(att.id)}
              disabled={deleting === att.id}
              style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-danger)", padding: 2, display: "flex" }}
            >
              <Trash2 size={13} />
            </button>
          </div>
        ))}

        {files.map((file, i) => (
          <div key={i} style={{ ...rowStyle, borderStyle: "dashed", borderColor: "var(--primary)" }}>
            <FileText size={14} style={{ color: "var(--primary)", flexShrink: 0 }} />
            <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "var(--text1)" }}>
              {file.name}
            </span>
            <span style={{ color: "var(--text3)", flexShrink: 0 }}>
              {formatSize(file.size)}
            </span>
            <button
              type="button"
              onClick={() => removeNew(i)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text3)", padding: 2, display: "flex" }}
            >
              <X size={13} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
