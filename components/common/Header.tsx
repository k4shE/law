import { useEffect } from "react";
import { useRouter } from "next/router";
import { useAuthStore } from "@/lib/auth-store";
import { isOrgScoped } from "@/lib/admin-access";
import { useFilterStore, YEAR_OPTIONS } from "@/lib/filter-store";
import { useThemeStore } from "@/lib/theme-store";
import { useIsCompact, useIsMobile } from "@/lib/useMediaQuery";
import { useQuery } from "@tanstack/react-query";
import { Search, Download, LogOut, Menu, Moon, Sun } from "lucide-react";
import { listOrganizations } from "@/lib/services/organization.service";
import { logout as apiLogout } from "@/lib/auth-api";
import HeaderSelect from "./HeaderSelect";

interface HeaderProps {
  showMenuButton?: boolean;
  onMenuClick?: () => void;
}

function initials(name: string) {
  return name.split(" ").slice(0, 2).map((w) => w[0] ?? "").join("").toUpperCase();
}

export default function Header({ showMenuButton = false, onMenuClick }: HeaderProps = {}) {
  const router = useRouter();
  const { pathname } = router;
  const user = useAuthStore((s) => s.user);
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const { year, orgId, setYear, setOrgId } = useFilterStore();
  const { theme, toggle } = useThemeStore();
  const isMobile = useIsMobile();
  const isCompact = useIsCompact();

  // Org-scoped roles (org_admin, user) shouldn't see the picker — their data is
  // already pinned to their own org server-side. Pin the filter to match so
  // list pages don't pass an empty/foreign orgId.
  const showOrgPicker = !isOrgScoped(user);
  useEffect(() => {
    if (!showOrgPicker && user?.organizationId && orgId !== user.organizationId) {
      setOrgId(user.organizationId);
    }
  }, [showOrgPicker, user?.organizationId, orgId, setOrgId]);

  async function handleLogout() {
    try { await apiLogout(); } catch { /* ignore */ }
    clearAuth();
    router.replace("/login");
  }

  const { data: orgs = [] } = useQuery({
    queryKey: ["organizations"],
    queryFn: () => listOrganizations(),
    staleTime: Infinity,
    enabled: showOrgPicker,
  });

  function handleExport() {
    alert("Экспорт хийж байна...");
  }

  void pathname;

  return (
    <header
      style={{
        height: 52,
        backgroundColor: "var(--topbar)",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: isMobile ? "0 12px" : "0 20px",
        flexShrink: 0,
        position: "sticky",
        top: 0,
        zIndex: 30,
        gap: isMobile ? 8 : 12,
      }}
    >
      {/* Mobile hamburger — opens the sidebar drawer */}
      {showMenuButton && (
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Цэс нээх"
          style={{
            width: 36,
            height: 36,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid var(--border)",
            borderRadius: 7,
            backgroundColor: "var(--inputBg)",
            color: "var(--text1)",
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          <Menu size={16} />
        </button>
      )}

      {/* Search — hidden on compact (<640) to save space */}
      {!isCompact && (
      <div style={{ position: "relative", flex: isMobile ? "1 1 0" : "0 0 260px", minWidth: 0 }}>
        <Search
          size={14}
          style={{
            position: "absolute",
            left: 11,
            top: "50%",
            transform: "translateY(-50%)",
            color: "var(--text3)",
            pointerEvents: "none",
          }}
        />
        <input
          type="text"
          placeholder="Хайх..."
          style={{
            width: "100%",
            height: 32,
            paddingLeft: 32,
            paddingRight: 32,
            border: "1px solid var(--border)",
            borderRadius: 7,
            fontSize: 13,
            fontWeight: 400,
            lineHeight: 1.4,
            color: "var(--text1)",
            backgroundColor: "var(--inputBg)",
            outline: "none",
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = "var(--primary)";
            e.currentTarget.style.backgroundColor = "var(--card)";
            e.currentTarget.style.boxShadow = "0 0 0 3px var(--navActiveBg)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = "var(--border)";
            e.currentTarget.style.backgroundColor = "var(--inputBg)";
            e.currentTarget.style.boxShadow = "none";
          }}
        />
        <kbd
          style={{
            position: "absolute",
            right: 9,
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: 10,
            color: "var(--text3)",
            backgroundColor: "var(--bg)",
            border: "1px solid var(--border)",
            borderRadius: 4,
            padding: "1px 5px",
            pointerEvents: "none",
          }}
        >
          /
        </kbd>
      </div>
      )}

      {/* Right controls */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: "auto" }}>
        {/* Year — hidden on compact */}
        {!isCompact && (
        <HeaderSelect
          width={110}
          value={String(year)}
          onChange={(v) => setYear(Number(v))}
          options={YEAR_OPTIONS.map((o) => ({ value: String(o.value), label: o.label }))}
        />
        )}

        {/* Org — only sysadmin / inspector can switch, hidden on compact */}
        {showOrgPicker && !isCompact && (
          <HeaderSelect
            width={180}
            value={orgId}
            onChange={setOrgId}
            placeholder="Бүх байгууллага"
            options={[
              { value: "", label: "Бүх байгууллага" },
              ...orgs.map((o) => ({ value: o.id, label: o.code })),
            ]}
          />
        )}

        {/* Export — icon-only on compact */}
        <button
          onClick={handleExport}
          title="Экспорт"
          style={{
            height: 32,
            width: isCompact ? 32 : undefined,
            padding: isCompact ? 0 : "0 12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            border: "1px solid var(--border)",
            borderRadius: 7,
            backgroundColor: "var(--inputBg)",
            color: "var(--text1)",
            fontSize: 13,
            fontWeight: 400,
            lineHeight: 1.4,
            cursor: "pointer",
            whiteSpace: "nowrap",
            flexShrink: 0,
            transition: "border-color 100ms, color 100ms",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--primary)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--primary)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--text1)";
          }}
        >
          <Download size={13} />
          {!isCompact && "Экспорт"}
        </button>

        {/* Dark mode toggle */}
        <button
          onClick={toggle}
          title={theme === "dark" ? "Гэрлэн горим" : "Харанхуй горим"}
          style={{
            width: 32,
            height: 32,
            border: "1px solid var(--border)",
            borderRadius: 7,
            backgroundColor: "var(--inputBg)",
            color: "var(--text1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            flexShrink: 0,
            transition: "border-color 100ms, color 100ms",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--primary)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--primary)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--text1)";
          }}
        >
          {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
        </button>

        {/* Avatar + logout */}
        {user && (
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <button
              type="button"
              onClick={() => router.push("/profile")}
              title={`${user.fullName} — профайл`}
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                backgroundColor: "var(--primary)",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                flexShrink: 0,
                border: "2px solid var(--navActiveBg)",
                padding: 0,
              }}
            >
              {initials(user.fullName)}
            </button>
            {!isCompact && (
            <button
              onClick={handleLogout}
              title="Гарах"
              style={{
                width: 32,
                height: 32,
                border: "1px solid var(--border)",
                borderRadius: 7,
                backgroundColor: "var(--inputBg)",
                color: "var(--text1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0,
                transition: "border-color 100ms, color 100ms",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--color-danger)";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--color-danger)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--text1)";
              }}
            >
              <LogOut size={13} />
            </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
