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
    border: "1px solid var(--border)",
    borderRadius: 7,
    backgroundColor: "var(--card)",
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background-color 100ms, border-color 100ms",
  };

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 16 }}>
      <span style={{ fontSize: 13, color: "var(--text2)" }}>
        Нийт {total} бичлэгээс {from}–{to}
      </span>
      <div style={{ display: "flex", gap: 4 }}>
        <button
          style={{ ...btnBase, color: page <= 1 ? "var(--text3)" : "var(--text1)" }}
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
              backgroundColor: p === page ? "var(--primary)" : "var(--card)",
              borderColor: p === page ? "var(--primary)" : "var(--border)",
              color: p === page ? "#fff" : "var(--text1)",
              fontWeight: p === page ? 600 : 500,
            }}
          >
            {p}
          </button>
        ))}
        <button
          style={{ ...btnBase, color: page >= totalPages ? "var(--text3)" : "var(--text1)" }}
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}
