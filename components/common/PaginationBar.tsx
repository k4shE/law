interface PaginationBarProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

export default function PaginationBar({ page, pageSize, total, onPageChange }: PaginationBarProps) {
  const totalPages = Math.ceil(total / pageSize);
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  const btnBase: React.CSSProperties = {
    height: 32,
    minWidth: 32,
    padding: "0 8px",
    border: "1px solid var(--color-border)",
    borderRadius: 20,
    backgroundColor: "#fff",
    fontFamily: '"IBM Plex Sans", sans-serif',
    fontSize: 13,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background-color 100ms",
  };

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 16 }}>
      <span style={{ fontSize: 13, color: "var(--color-text-secondary)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
        Нийт {total} бичлэгээс {from}–{to}
      </span>
      <div style={{ display: "flex", gap: 4 }}>
        <button
          style={{ ...btnBase, color: page <= 1 ? "var(--color-text-muted)" : "var(--color-text-primary)" }}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          ‹
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            style={{
              ...btnBase,
              backgroundColor: p === page ? "var(--color-primary)" : "#fff",
              borderColor: p === page ? "var(--color-primary)" : "var(--color-border)",
              color: p === page ? "#fff" : "var(--color-text-primary)",
              fontWeight: p === page ? 500 : 400,
            }}
          >
            {p}
          </button>
        ))}
        <button
          style={{ ...btnBase, color: page >= totalPages ? "var(--color-text-muted)" : "var(--color-text-primary)" }}
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}
