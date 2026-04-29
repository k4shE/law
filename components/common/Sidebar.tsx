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
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

const GROUPS: {
  label?: string;
  items: {
    href: string;
    label: string;
    icon: React.FC<{ size: number; strokeWidth: number }>;
  }[];
}[] = [
  {
    items: [{ href: "/dashboard", label: "Дашбоард", icon: LayoutDashboard }],
  },
  {
    label: "ХЯНАЛТ ШАЛГАЛТ",
    items: [
      {
        href: "/inspection-plan",
        label: "Жилийн төлөвлөгөө",
        icon: ClipboardList,
      },
    ],
  },
  {
    label: "БҮРТГЭЛ",
    items: [
      { href: "/inspection", label: "Хяналт шалгалт", icon: SearchCheck },
      { href: "/violation", label: "Алдаа, зөрчил", icon: AlertTriangle },
      { href: "/organization", label: "Байгууллага", icon: Building2 },
    ],
  },
];

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({ isOpen: isSidebarOpen, onToggle }: SidebarProps) {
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
      className={[
        "fixed top-0 left-0 h-screen bg-white border-r border-divider flex flex-col z-40 overflow-y-auto transition-[width] duration-200",
        isSidebarOpen ? "w-60" : "w-20",
      ].join(" ")}
    >
      {/* Logo */}
      <div
        className={[
          "h-16 px-3 flex items-center border-b border-divider shrink-0",
          isSidebarOpen ? "justify-between gap-2.5 px-5" : "justify-center",
        ].join(" ")}
      >
        {isSidebarOpen && (
          <div className="grid grid-cols-[auto_1fr] items-center gap-1.5 min-w-0">
            <div className="w-8 h-8 bg-navy rounded-lg flex items-center justify-center shrink-0">
              <span className="text-white text-xs font-bold font-sans tracking-tight">
                ХЗ
              </span>
            </div>
            <div>
              <div className="font-display text-sm text-ink leading-tight">
                ХЗДХ Хяналт
              </div>
              <div className="text-[10px] text-slate font-sans">
                Мэдээллийн сан
              </div>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={onToggle}
          title={isSidebarOpen ? "Хураах" : "Дэлгэх"}
          aria-label={isSidebarOpen ? "Хажуу цэс хураах" : "Хажуу цэс дэлгэх"}
          className="p-2 text-slate border-none bg-transparent rounded-md cursor-pointer hover:text-ink transition-colors duration-100 shrink-0"
        >
          {isSidebarOpen ? (
            <PanelLeftClose size={18} />
          ) : (
            <PanelLeftOpen size={18} />
          )}
        </button>
      </div>
      {/* Nav groups */}
      <nav className="flex-1 py-2">
        {GROUPS.map((group, gi) => (
          <div key={gi} className={gi > 0 ? "mt-1" : ""}>
            {group.label && isSidebarOpen && (
              <div className="px-5 pt-3 pb-1 text-[10px] font-medium font-sans text-slate uppercase tracking-widest">
                {group.label}
              </div>
            )}
            {group.items.map(({ href, label, icon: Icon }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={[
                    "relative flex items-center h-10 mx-2 px-3 rounded-lg text-[13px] font-sans no-underline transition-colors duration-100",
                    isSidebarOpen ? "gap-2.5 justify-start" : "justify-center",
                    active
                      ? "bg-navy-light text-navy font-medium"
                      : "text-slate hover:bg-surface hover:text-ink font-normal",
                  ].join(" ")}
                  title={!isSidebarOpen ? label : undefined}
                >
                  {active && (
                    <span className="absolute -left-2 top-2 bottom-2 w-[3px] bg-accent rounded-r-sm" />
                  )}
                  <Icon size={16} strokeWidth={active ? 2 : 1.75} />
                  {isSidebarOpen && label}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom: user */}
      {/* {user && (
        <div
          className={[
            "px-4 py-3 border-t border-divider flex items-center",
            isSidebarOpen ? "gap-2.5" : "justify-center",
          ].join(" ")}
        >
          <div className="w-8 h-8 rounded-full bg-navy-light text-navy flex items-center justify-center text-xs font-semibold font-sans shrink-0">
            {initials(user.fullName)}
          </div>
          {isSidebarOpen && (
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-ink truncate">
                {user.fullName}
              </div>
              <div className="text-[10px] text-slate">{user.role}</div>
            </div>
          )}
          <button
            onClick={clearAuth}
            title="Гарах"
            className="w-7 h-7 flex items-center justify-center border-none bg-transparent rounded-md cursor-pointer text-slate hover:text-risk transition-colors duration-100 shrink-0"
          >
            <LogOut size={14} />
          </button>
        </div>
      )} */}
    </aside>
  );
}
