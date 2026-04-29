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
    border: "1px solid var(--color-border)",
    backgroundColor: "#fafbfc",
    fontSize: 13,
    fontFamily: '"IBM Plex Sans", sans-serif',
  };

  return (
    <div style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid var(--color-border)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
          Хавсралт файл
        </span>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            padding: "5px 12px", fontSize: 12, fontFamily: '"IBM Plex Sans", sans-serif',
            border: "1px solid var(--color-border)", borderRadius: 20,
            backgroundColor: "#fff", color: "var(--color-text-secondary)",
            cursor: "pointer",
          }}
        >
          <Paperclip size={13} />
          Файл нэмэх
        </button>
        <input ref={inputRef} type="file" multiple hidden onChange={handleFilePick} />
      </div>

      {existing.length === 0 && files.length === 0 && (
        <p style={{ fontSize: 13, color: "var(--color-text-muted)", fontFamily: '"IBM Plex Sans", sans-serif', padding: "8px 0" }}>
          Хавсаргасан файл байхгүй
        </p>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {existing.map((att) => (
          <div key={att.id} style={rowStyle}>
            <FileText size={14} style={{ color: "var(--color-text-muted)", flexShrink: 0 }} />
            <a
              href={fileUrl(att.url)}
              target="_blank"
              rel="noreferrer"
              style={{ flex: 1, color: "var(--color-primary)", textDecoration: "none", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
            >
              {att.originalName}
            </a>
            <span style={{ color: "var(--color-text-muted)", flexShrink: 0 }}>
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
          <div key={i} style={{ ...rowStyle, borderStyle: "dashed", borderColor: "var(--color-primary)" }}>
            <FileText size={14} style={{ color: "var(--color-primary)", flexShrink: 0 }} />
            <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "var(--color-text-primary)" }}>
              {file.name}
            </span>
            <span style={{ color: "var(--color-text-muted)", flexShrink: 0 }}>
              {formatSize(file.size)}
            </span>
            <button
              type="button"
              onClick={() => removeNew(i)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-text-muted)", padding: 2, display: "flex" }}
            >
              <X size={13} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
