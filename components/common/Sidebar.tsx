import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useAuthStore } from "@/lib/auth-store";
import { canSeeModule, ROLE_LABEL } from "@/lib/admin-access";
import {
  LayoutDashboard,
  ClipboardList,
  AlertTriangle,
  SearchCheck,
  Building2,
  Users,
  Settings,
  ScrollText,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  icon: React.FC<{ size: number; strokeWidth: number }>;
  module: string;
}

const GROUPS: { label?: string; items: NavItem[] }[] = [
  {
    items: [
      { href: "/dashboard", label: "Дашбоард", icon: LayoutDashboard, module: "dashboard" },
    ],
  },
  {
    label: "ХЯНАЛТ ШАЛГАЛТ",
    items: [
      { href: "/inspection-plan", label: "Жилийн төлөвлөгөө", icon: ClipboardList, module: "inspection-plan" },
    ],
  },
  {
    label: "БҮРТГЭЛ",
    items: [
      { href: "/inspection",   label: "Хяналт шалгалт", icon: SearchCheck,   module: "inspection" },
      { href: "/violation",    label: "Алдаа, зөрчил",  icon: AlertTriangle, module: "violation" },
      { href: "/organization", label: "Байгууллага",    icon: Building2,     module: "organization" },
    ],
  },
  {
    label: "СИСТЕМ",
    items: [
      { href: "/users",           label: "Хэрэглэгч",           icon: Users,      module: "user" },
      { href: "/audit-logs",      label: "Лог", icon: ScrollText, module: "audit-log" },
      { href: "/system-settings", label: "Системийн тохиргоо",  icon: Settings,   module: "system-settings" },
    ],
  },
];

function NavLink({
  href,
  label,
  icon: Icon,
  active,
  isOpen,
}: {
  href: string;
  label: string;
  icon: React.FC<{ size: number; strokeWidth: number }>;
  active: boolean;
  isOpen: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      href={href}
      title={!isOpen ? label : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        height: 38,
        margin: "3px 10px",
        padding: isOpen ? "8px 12px" : "0",
        justifyContent: isOpen ? "flex-start" : "center",
        borderRadius: 10,
        fontFamily: '"DM Sans", sans-serif',
        fontSize: 13,
        lineHeight: 1.4,
        letterSpacing: 0,
        fontWeight: active ? 600 : 500,
        color: active ? "var(--navActiveC)" : hovered ? "var(--text1)" : "var(--navC)",
        background: active
          ? "var(--navActiveBg)"
          : hovered
            ? "var(--navHoverBg)"
            : "transparent",
        border: active ? "1px solid var(--primary)" : "1px solid transparent",
        boxShadow: active ? "inset 3px 0 0 var(--primary)" : "none",
        textDecoration: "none",
        gap: isOpen ? 10 : 0,
        transition: "color 100ms, background 100ms, border-color 100ms, box-shadow 100ms",
      }}
    >
      <Icon size={16} strokeWidth={active ? 2 : 1.75} />
      {isOpen && label}
    </Link>
  );
}

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const { pathname } = useRouter();
  const user = useAuthStore((s) => s.user);
  const clearAuth = useAuthStore((s) => s.clearAuth);

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(href + "/");
  }

  function initials(name: string) {
    return name
      .split(" ")
      .slice(0, 2)
      .map((w) => w[0] ?? "")
      .join("")
      .toUpperCase();
  }

  return (
    <aside
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        height: "100vh",
        width: isOpen ? 220 : 62,
        background: "var(--sidebar)",
        borderRight: "1px solid var(--sbBorder)",
        display: "flex",
        flexDirection: "column",
        zIndex: 40,
        overflowY: "auto",
        overflowX: "hidden",
        transition: "width 200ms",
        flexShrink: 0,
      }}
    >
      {/* Logo / brand header */}
      <div
        style={{
          height: 52,
          display: "flex",
          alignItems: "center",
          justifyContent: isOpen ? "space-between" : "center",
          padding: isOpen ? "0 12px 0 16px" : "0",
          borderBottom: "1px solid var(--sbBorder)",
          flexShrink: 0,
        }}
      >
        {isOpen && (
          <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
            <img
              src="/logo.png"
              alt="ХЗДХ"
              width={32}
              height={32}
              style={{ objectFit: "contain", borderRadius: 6, flexShrink: 0 }}
            />
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "var(--text1)",
                  lineHeight: 1.3,
                  letterSpacing: 0,
                  whiteSpace: "nowrap",
                }}
              >
                ХЗДХ Хяналт
              </div>
              <div
                style={{
                  fontSize: 10.5,
                  fontWeight: 500,
                  color: "var(--text3)",
                  lineHeight: 1.4,
                  whiteSpace: "nowrap",
                }}
              >
                Мэдээллийн сан
              </div>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={onToggle}
          title={isOpen ? "Хураах" : "Дэлгэх"}
          aria-label={isOpen ? "Хажуу цэс хураах" : "Хажуу цэс дэлгэх"}
          style={{
            width: isOpen ? 28 : 34,
            height: isOpen ? 28 : 34,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--navActiveBg)",
            border: "1px solid var(--border)",
            borderRadius: 7,
            color: "var(--primary)",
            cursor: "pointer",
            flexShrink: 0,
            transition: "background 100ms",
          }}
        >
          {isOpen ? <PanelLeftClose size={15} /> : <PanelLeftOpen size={15} />}
        </button>
      </div>

      {/* Nav groups */}
      <nav style={{ flex: 1, padding: "8px 0" }}>
        {GROUPS.map((group, gi) => {
          const visibleItems = group.items.filter((it) => canSeeModule(user, it.module));
          if (visibleItems.length === 0) return null;
          return (
          <div key={gi} style={{ marginTop: gi > 0 ? 4 : 0 }}>
            {group.label && isOpen && (
              <div
                style={{
                  padding: "10px 20px 4px",
                  fontSize: 10,
                  fontWeight: 600,
                  color: "var(--text3)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  whiteSpace: "nowrap",
                }}
              >
                {group.label}
              </div>
            )}
            {visibleItems.map(({ href, label, icon: Icon }) => (
              <NavLink
                key={href}
                href={href}
                label={label}
                icon={Icon}
                active={isActive(href)}
                isOpen={isOpen}
              />
            ))}
          </div>
          );
        })}
      </nav>

      {/* User footer */}
      {user && (
        <div
          style={{
            padding: isOpen ? "10px 12px" : "10px 0",
            borderTop: "1px solid var(--sbBorder)",
            display: "flex",
            alignItems: "center",
            justifyContent: isOpen ? "flex-start" : "center",
            gap: isOpen ? 8 : 0,
            flexShrink: 0,
          }}
        >
          <Link
            href="/profile"
            title="Профайл"
            style={{
              display: "flex",
              alignItems: "center",
              gap: isOpen ? 8 : 0,
              flex: 1,
              minWidth: 0,
              textDecoration: "none",
              color: "inherit",
              borderRadius: 8,
              padding: "2px 4px",
            }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: "50%",
                background: "var(--navActiveBg)",
                color: "var(--navActiveC)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                fontWeight: 600,
                flexShrink: 0,
              }}
            >
              {initials(user.fullName)}
            </div>
            {isOpen && (
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: "var(--text1)",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {user.fullName}
                </div>
                <div style={{ fontSize: 10, color: "var(--text3)" }}>{ROLE_LABEL[user.role] ?? user.role}</div>
              </div>
            )}
          </Link>
          <button
            onClick={clearAuth}
            title="Гарах"
            style={{
              width: 26,
              height: 26,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "none",
              border: "none",
              borderRadius: 6,
              color: "var(--text3)",
              cursor: "pointer",
              flexShrink: 0,
              transition: "color 100ms",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "var(--color-danger)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "var(--text3)";
            }}
          >
            <LogOut size={13} />
          </button>
        </div>
      )}
    </aside>
  );
}
