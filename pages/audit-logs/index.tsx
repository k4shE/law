import Head from "next/head";
import { useState } from "react";
import { useRouter } from "next/router";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { withAuth } from "@/lib/with-auth";
import { useAuthStore } from "@/lib/auth-store";
import { canSeeModule } from "@/lib/admin-access";
import { listAuditLogs, type AuditLogEntry } from "@/lib/services/audit-log.service";
import ListHeader from "@/components/common/ListHeader";
import SearchInput from "@/components/common/SearchInput";
import PaginationBar from "@/components/common/PaginationBar";
import DropDownSelect from "@/components/common/DropDownSelect";

const PAGE_SIZE = 50;

const ACTION_LABELS: Record<string, string> = {
  CREATE: "Үүсгэх",
  UPDATE: "Засах",
  DELETE: "Устгах",
  LOGIN: "Нэвтрэх",
  LOGOUT: "Гарах",
  LOGIN_FAILED: "Нэвтрэлт амжилтгүй",
  ACCESS_DENIED: "Зөвшөөрөлгүй хандалт",
  SYSTEM_ERROR: "Системийн алдаа",
  PERMISSION_CHANGE: "Эрх өөрчлөх",
  PASSWORD_CHANGE: "Нууц үг солих",
  PASSWORD_RESET: "Нууц үг сэргээгдсэн",
  PASSWORD_RESET_REQUEST: "Сэргээх хүсэлт",
  PROFILE_UPDATE: "Профайл засах",
};

const RESOURCE_LABELS: Record<string, string> = {
  "inspection-plan": "Жилийн төлөвлөгөө",
  "inspection":      "Хяналт шалгалт",
  "violation":       "Алдаа, зөрчил",
  "organization":    "Байгууллага",
  "user":            "Хэрэглэгч",
  "auth":            "Нэвтрэлт",
  "http":            "HTTP",
  "role-module":     "Эрхийн матриц",
};

const ACTION_OPTIONS = [
  { value: "", label: "Бүх үйлдэл" },
  ...Object.entries(ACTION_LABELS).map(([value, label]) => ({ value, label })),
];

const RESOURCE_OPTIONS = [
  { value: "", label: "Бүх модуль" },
  ...Object.entries(RESOURCE_LABELS).map(([value, label]) => ({ value, label })),
];

function ActionBadge({ action }: { action: string }) {
  const color =
    action === "DELETE" || action === "SYSTEM_ERROR" ? "var(--color-danger)" :
    action === "LOGIN_FAILED" || action === "ACCESS_DENIED" ? "var(--color-danger)" :
    action === "CREATE" ? "var(--status-good)" :
    action === "UPDATE" ? "var(--status-warn)" :
    action === "LOGIN" || action === "LOGOUT" ? "var(--text2)" :
    "var(--primary)";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "2px 8px",
        borderRadius: 6,
        fontSize: 11.5,
        fontWeight: 500,
        background: "transparent",
        border: `1px solid ${color}`,
        color,
      }}
    >
      {ACTION_LABELS[action] ?? action}
    </span>
  );
}

function DetailCell({ detail }: { detail: string | null }) {
  if (!detail) return <span style={{ color: "var(--text3)" }}>—</span>;
  let parsed: unknown;
  try { parsed = JSON.parse(detail); } catch { return <span style={{ fontFamily: "monospace", fontSize: 12 }}>{detail}</span>; }
  if (parsed && typeof parsed === "object") {
    return (
      <span style={{ fontFamily: "monospace", fontSize: 12, color: "var(--text2)" }}>
        {Object.entries(parsed as Record<string, unknown>)
          .filter(([, v]) => v !== null && v !== undefined && v !== "")
          .map(([k, v]) => `${k}=${typeof v === "string" ? v : JSON.stringify(v)}`)
          .join("  ")}
      </span>
    );
  }
  return <span style={{ fontFamily: "monospace", fontSize: 12 }}>{String(parsed)}</span>;
}

function AuditLogsPage() {
  const router = useRouter();
  const me = useAuthStore((s) => s.user);
  const allowed = canSeeModule(me, "audit-log");

  const [search, setSearch] = useState("");
  const [action, setAction] = useState("");
  const [resource, setResource] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ["audit-logs", { search, action, resource, from, to, page }],
    queryFn: () => listAuditLogs({
      search: search || undefined,
      action: action || undefined,
      resource: resource || undefined,
      from: from || undefined,
      to: to || undefined,
      page,
      pageSize: PAGE_SIZE,
    }),
    enabled: allowed,
  });

  if (!me) return null;
  if (!allowed) {
    if (typeof window !== "undefined") router.replace("/dashboard");
    return null;
  }

  const items: AuditLogEntry[] = data?.items ?? [];
  const total = data?.total ?? 0;

  return (
    <>
      <Head><title>Үйл ажиллагааны түүх</title></Head>

      <ListHeader title="Үйл ажиллагааны түүх" />

      <div
        style={{
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
          marginBottom: 12,
        }}
      >
        <SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} />
        <div style={{ width: 180 }}>
          <DropDownSelect
            value={action}
            onChange={(v) => { setAction(v); setPage(1); }}
            options={ACTION_OPTIONS}
          />
        </div>
        <div style={{ width: 200 }}>
          <DropDownSelect
            value={resource}
            onChange={(v) => { setResource(v); setPage(1); }}
            options={RESOURCE_OPTIONS}
          />
        </div>
        <input
          type="date"
          value={from}
          onChange={(e) => { setFrom(e.target.value); setPage(1); }}
          className="field-input"
          style={{ width: 150 }}
          title="Эхлэх огноо"
        />
        <input
          type="date"
          value={to}
          onChange={(e) => { setTo(e.target.value); setPage(1); }}
          className="field-input"
          style={{ width: 150 }}
          title="Дуусах огноо"
        />
      </div>

      <div style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, boxShadow: "var(--shadow-card)", overflow: "hidden" }}>
        {isLoading ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--text3)", fontSize: 14 }}>Ачааллаж байна...</div>
        ) : items.length === 0 ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--text3)", fontSize: 14 }}>Тохирох бичлэг алга</div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="striped-table">
              <thead>
                <tr>
                  <th style={{ whiteSpace: "nowrap" }}>Огноо</th>
                  <th>Хэрэглэгч</th>
                  <th>Үйлдэл</th>
                  <th>Модуль</th>
                  <th>ID</th>
                  <th>Дэлгэрэнгүй</th>
                  <th>IP</th>
                </tr>
              </thead>
              <tbody>
                {items.map((row) => (
                  <tr key={row.id}>
                    <td style={{ padding: "10px 16px", color: "var(--text2)", whiteSpace: "nowrap", fontFamily: "monospace", fontSize: 12 }}>
                      {format(new Date(row.createdAt), "yyyy.MM.dd HH:mm:ss")}
                    </td>
                    <td style={{ padding: "10px 16px", color: "var(--text1)" }}>
                      {row.userFullName ?? row.username ?? <span style={{ color: "var(--text3)" }}>система</span>}
                      {row.username && row.userFullName && (
                        <span style={{ color: "var(--text3)", fontSize: 12, marginLeft: 6 }}>@{row.username}</span>
                      )}
                    </td>
                    <td style={{ padding: "10px 16px" }}>
                      <ActionBadge action={row.action} />
                    </td>
                    <td style={{ padding: "10px 16px", color: "var(--text2)" }}>
                      {RESOURCE_LABELS[row.resource] ?? row.resource}
                    </td>
                    <td style={{ padding: "10px 16px", color: "var(--text3)", fontFamily: "monospace", fontSize: 11.5, maxWidth: 140, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {row.resourceId ?? "—"}
                    </td>
                    <td style={{ padding: "10px 16px", maxWidth: 360, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      <DetailCell detail={row.detail} />
                    </td>
                    <td style={{ padding: "10px 16px", color: "var(--text3)", fontFamily: "monospace", fontSize: 12, whiteSpace: "nowrap" }}>
                      {row.ip ?? "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {total > PAGE_SIZE && (
        <PaginationBar page={page} pageSize={PAGE_SIZE} total={total} onPageChange={setPage} />
      )}
    </>
  );
}

export default withAuth(AuditLogsPage);
