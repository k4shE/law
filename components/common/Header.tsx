import { useRouter } from "next/router";
import { useAuthStore } from "@/lib/auth-store";
import { useFilterStore, YEAR_OPTIONS } from "@/lib/filter-store";
import { useQuery } from "@tanstack/react-query";
import { Search, Download, LogOut } from "lucide-react";
import { listOrganizations } from "@/lib/services/organization.service";
import { logout as apiLogout } from "@/lib/auth-api";

function initials(name: string) {
  return name.split(" ").slice(0, 2).map((w) => w[0] ?? "").join("").toUpperCase();
}

const PILL_SELECT: React.CSSProperties = {
  height: 34,
  padding: "0 12px",
  border: "1px solid var(--color-border)",
  borderRadius: 20,
  fontSize: 13,
  fontFamily: '"IBM Plex Sans", sans-serif',
  color: "var(--color-text-secondary)",
  backgroundColor: "#fff",
  cursor: "pointer",
  outline: "none",
  appearance: "none",
  WebkitAppearance: "none",
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239BAABB' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 10px center",
  paddingRight: 28,
};

export default function Header() {
  const router = useRouter();
  const { pathname } = router;
  const user = useAuthStore((s) => s.user);
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const { year, orgId, setYear, setOrgId } = useFilterStore();

  async function handleLogout() {
    try { await apiLogout(); } catch { /* ignore */ }
    clearAuth();
    router.replace("/login");
  }

  const { data: orgs = [] } = useQuery({
    queryKey: ["organizations"],
    queryFn: () => listOrganizations(),
    staleTime: Infinity,
  });

  function handleExport() {
    // TODO: implement CSV export
    alert("Экспорт хийж байна...");
  }

  void pathname; // reserved for breadcrumb

  return (
    <header
      style={{
        height: 64,
        backgroundColor: "#fff",
        borderBottom: "1px solid var(--color-border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        flexShrink: 0,
        position: "sticky",
        top: 0,
        zIndex: 30,
        gap: 16,
      }}
    >
      {/* Search */}
      <div style={{ position: "relative", flex: "0 0 280px" }}>
        <Search
          size={15}
          style={{
            position: "absolute",
            left: 12,
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--color-text-muted)",
            pointerEvents: "none",
          }}
        />
        <input
          type="text"
          placeholder="Хайх..."
          style={{
            width: "100%",
            height: 36,
            paddingLeft: 36,
            paddingRight: 36,
            border: "1px solid var(--color-border)",
            borderRadius: 20,
            fontSize: 13,
            fontFamily: '"IBM Plex Sans", sans-serif',
            color: "var(--color-text-primary)",
            backgroundColor: "var(--color-surface)",
            outline: "none",
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = "var(--color-primary)";
            e.currentTarget.style.backgroundColor = "#fff";
            e.currentTarget.style.boxShadow = "0 0 0 3px var(--color-primary-light)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = "var(--color-border)";
            e.currentTarget.style.backgroundColor = "var(--color-surface)";
            e.currentTarget.style.boxShadow = "none";
          }}
        />
        <kbd
          style={{
            position: "absolute",
            right: 10,
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: 10,
            color: "var(--color-text-muted)",
            backgroundColor: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            borderRadius: 4,
            padding: "1px 5px",
            fontFamily: '"IBM Plex Sans", sans-serif',
            pointerEvents: "none",
          }}
        >
          /
        </kbd>
      </div>

      {/* Right controls */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginLeft: "auto" }}>
        {/* Year */}
        <select
          value={String(year)}
          onChange={(e) => setYear(Number(e.target.value))}
          style={PILL_SELECT}
        >
          {YEAR_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        {/* Org */}
        <select
          value={orgId}
          onChange={(e) => setOrgId(e.target.value)}
          style={{ ...PILL_SELECT, maxWidth: 180 }}
        >
          <option value="">Бүх байгууллага</option>
          {orgs.map((o) => (
            <option key={o.id} value={o.id}>
              {o.code}
            </option>
          ))}
        </select>

        {/* Export */}
        <button
          onClick={handleExport}
          style={{
            height: 34,
            padding: "0 14px",
            display: "flex",
            alignItems: "center",
            gap: 6,
            border: "1px solid var(--color-border)",
            borderRadius: 20,
            backgroundColor: "#fff",
            color: "var(--color-text-secondary)",
            fontSize: 13,
            fontFamily: '"IBM Plex Sans", sans-serif',
            cursor: "pointer",
            whiteSpace: "nowrap",
            transition: "border-color 100ms, color 100ms",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--color-primary)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--color-primary)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--color-border)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-secondary)";
          }}
        >
          <Download size={13} />
          Экспорт
        </button>

        {/* Avatar + logout */}
        {user && (
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              title={user.fullName}
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                backgroundColor: "var(--color-primary)",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: 600,
                fontFamily: '"IBM Plex Sans", sans-serif',
                cursor: "default",
                flexShrink: 0,
                border: "2px solid var(--color-primary-light)",
              }}
            >
              {initials(user.fullName)}
            </div>
            <button
              onClick={handleLogout}
              title="Гарах"
              style={{
                width: 34,
                height: 34,
                border: "1px solid var(--color-border)",
                borderRadius: "50%",
                backgroundColor: "#fff",
                color: "var(--color-text-muted)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--color-danger)";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--color-danger)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--color-border)";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-muted)";
              }}
            >
              <LogOut size={14} />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
