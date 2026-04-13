import Link from "next/link";
import { useRouter } from "next/router";
import { useAuthStore } from "@/lib/auth-store";
import {
  LayoutDashboard,
  ClipboardList,
  AlertTriangle,
  SearchCheck,
  Building2,
  LogOut,
} from "lucide-react";

const GROUPS: {
  label?: string;
  items: { href: string; label: string; icon: React.FC<{ size: number; strokeWidth: number }> }[];
}[] = [
  {
    items: [
      { href: "/dashboard", label: "Дашбоард", icon: LayoutDashboard },
    ],
  },
  {
    label: "ХЯНАЛТ ШАЛГАЛТ",
    items: [
      { href: "/inspection-plan", label: "Жилийн төлөвлөгөө", icon: ClipboardList },
      { href: "/inspection",      label: "Хяналт шалгалт",    icon: SearchCheck    },
    ],
  },
  {
    label: "БҮРТГЭЛ",
    items: [
      { href: "/violation",    label: "Алдаа, зөрчил", icon: AlertTriangle },
      { href: "/organization", label: "Байгууллага",   icon: Building2    },
    ],
  },
];

export default function Sidebar() {
  const { pathname } = useRouter();
  const user = useAuthStore((s) => s.user);
  const clearAuth = useAuthStore((s) => s.clearAuth);

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(href + "/");
  }

  function initials(name: string) {
    return name.split(" ").slice(0, 2).map((w) => w[0] ?? "").join("").toUpperCase();
  }

  return (
    <aside
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 240,
        height: "100vh",
        backgroundColor: "#fff",
        borderRight: "1px solid var(--color-border)",
        display: "flex",
        flexDirection: "column",
        zIndex: 40,
        overflowY: "auto",
      }}
    >
      {/* Logo */}
      <div
        style={{
          height: 64,
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
          borderBottom: "1px solid var(--color-border)",
          gap: 10,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            backgroundColor: "var(--color-primary)",
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <span style={{ color: "#fff", fontSize: 12, fontWeight: 700, fontFamily: '"IBM Plex Sans", sans-serif', letterSpacing: "-0.5px" }}>
            ХЗ
          </span>
        </div>
        <div>
          <div style={{ fontFamily: '"DM Serif Display", serif', fontSize: 14, color: "var(--color-text-primary)", lineHeight: 1.2 }}>
            ХЗДХ Хяналт
          </div>
          <div style={{ fontSize: 10, color: "var(--color-text-muted)", fontFamily: '"IBM Plex Sans", sans-serif' }}>
            Мэдээллийн сан
          </div>
        </div>
      </div>

      {/* Nav groups */}
      <nav style={{ flex: 1, padding: "8px 0" }}>
        {GROUPS.map((group, gi) => (
          <div key={gi} style={{ marginTop: gi > 0 ? 4 : 0 }}>
            {group.label && (
              <div
                style={{
                  padding: "12px 20px 4px",
                  fontSize: 10,
                  fontWeight: 500,
                  fontFamily: '"IBM Plex Sans", sans-serif',
                  color: "var(--color-text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                {group.label}
              </div>
            )}
            {group.items.map(({ href, label, icon: Icon }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    height: 40,
                    margin: "1px 8px",
                    padding: "0 12px",
                    borderRadius: 8,
                    color: active ? "var(--color-primary)" : "var(--color-text-secondary)",
                    backgroundColor: active ? "var(--color-primary-light)" : "transparent",
                    textDecoration: "none",
                    fontSize: 13,
                    fontFamily: '"IBM Plex Sans", sans-serif',
                    fontWeight: active ? 500 : 400,
                    position: "relative",
                    transition: "background-color 100ms, color 100ms",
                  }}
                  onMouseEnter={(e) => {
                    if (!active) {
                      (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "var(--color-surface)";
                      (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-text-primary)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!active) {
                      (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "transparent";
                      (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-text-secondary)";
                    }
                  }}
                >
                  {active && (
                    <span
                      className="nav-active-bar"
                      style={{
                        position: "absolute",
                        left: -8,
                        top: 8,
                        bottom: 8,
                        width: 3,
                        backgroundColor: "var(--color-accent)",
                        borderRadius: "0 2px 2px 0",
                      }}
                    />
                  )}
                  <Icon size={16} strokeWidth={active ? 2 : 1.75} />
                  {label}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom: user */}
      {user && (
        <div
          style={{
            padding: "12px 16px",
            borderTop: "1px solid var(--color-border)",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              backgroundColor: "var(--color-primary-light)",
              color: "var(--color-primary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 600,
              fontFamily: '"IBM Plex Sans", sans-serif',
              flexShrink: 0,
            }}
          >
            {initials(user.fullName)}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: "var(--color-text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {user.fullName}
            </div>
            <div style={{ fontSize: 10, color: "var(--color-text-muted)" }}>{user.role}</div>
          </div>
          <button
            onClick={clearAuth}
            title="Гарах"
            style={{
              width: 28,
              height: 28,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "none",
              background: "transparent",
              borderRadius: 6,
              cursor: "pointer",
              color: "var(--color-text-muted)",
              flexShrink: 0,
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--color-danger)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-muted)"; }}
          >
            <LogOut size={14} />
          </button>
        </div>
      )}
    </aside>
  );
}
