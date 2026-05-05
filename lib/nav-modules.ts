import {
  LayoutDashboard,
  ClipboardList,
  AlertTriangle,
  SearchCheck,
  Building2,
  Users,
  Settings,
  ScrollText,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: React.FC<{ size: number; strokeWidth: number }>;
  module: string;
}

export interface NavGroup {
  label?: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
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
      { href: "/users",           label: "Хэрэглэгч",          icon: Users,      module: "user" },
      { href: "/audit-logs",      label: "Лог",                icon: ScrollText, module: "audit-log" },
      { href: "/system-settings", label: "Системийн тохиргоо", icon: Settings,   module: "system-settings" },
    ],
  },
];

const ALL_NAV_ITEMS: NavItem[] = NAV_GROUPS.flatMap((g) => g.items);

/**
 * Resolve which module gates a given pathname based on the nav config.
 * Returns null for non-gated routes (login, profile, etc.). Longest-prefix
 * match so `/users/[id]/edit` correctly resolves to the `user` module.
 */
export function moduleForPath(pathname: string): string | null {
  let best: NavItem | null = null;
  for (const item of ALL_NAV_ITEMS) {
    if (pathname === item.href || pathname.startsWith(item.href + "/")) {
      if (!best || item.href.length > best.href.length) best = item;
    }
  }
  return best?.module ?? null;
}
