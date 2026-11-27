"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  Camera,
  Gift,
  House,
  Info,
  LayoutGrid,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Sparkles,
  Sprout,
  Store,
  Trophy,
  Truck,
  X,
} from "lucide-react";
import { LogoMark, Wordmark } from "@/components/app/Logo";
import { cn } from "@/lib/utils";

type Item = { href: string; icon: React.ElementType; label: string; match?: string[] };

const groups: { label: string; items: Item[] }[] = [
  { label: "Overview", items: [{ href: "/user", icon: LayoutGrid, label: "Home" }] },
  {
    label: "Take action",
    items: [
      { href: "/user/report", icon: Camera, label: "Report waste" },
      { href: "/user/collect", icon: Truck, label: "Collect waste" },
      { href: "/user/residential", icon: House, label: "Residential pickup" },
    ],
  },
  {
    label: "Earn",
    items: [
      { href: "/user/rewards", icon: Gift, label: "Rewards" },
      { href: "/user/leaderboard", icon: Trophy, label: "Leaderboard" },
      {
        href: "/user/certificate/questions",
        icon: BadgeCheck,
        label: "Certificate",
        match: ["/user/certificate", "/user/Badge"],
      },
    ],
  },
  {
    label: "Explore",
    items: [
      { href: "/user/market", icon: Store, label: "Marketplace" },
      { href: "/user/recycling-recommendations", icon: Sparkles, label: "Recycling AI" },
    ],
  },
];

const account: Item[] = [
  { href: "/user/profile", icon: Settings, label: "Settings" },
  { href: "/landing", icon: Info, label: "About WasteZero" },
];

function isActive(pathname: string, item: Item) {
  if (item.href === "/user") return pathname === "/user";
  return (item.match ?? [item.href]).some((p) => pathname === p || pathname.startsWith(p + "/"));
}

function NavLink({ item, pathname, collapsed }: { item: Item; pathname: string; collapsed: boolean }) {
  const active = isActive(pathname, item);
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      title={collapsed ? item.label : undefined}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative flex items-center gap-3 rounded-2xl py-2.5 text-[14px] font-medium transition duration-200",
        collapsed ? "justify-center px-0" : "px-3",
        active ? "bg-lime-600 text-white shadow-sm" : "text-ink-600 hover:bg-lime-100/70 hover:text-ink"
      )}
    >
      <Icon
        className={cn(
          "h-[18px] w-[18px] shrink-0 transition",
          active ? "text-white" : "text-lime-600"
        )}
      />
      {!collapsed && <span className="truncate">{item.label}</span>}
    </Link>
  );
}

function Panel({
  collapsed,
  onToggle,
  onClose,
}: {
  collapsed: boolean;
  onToggle?: () => void;
  onClose?: () => void;
}) {
  const pathname = usePathname();
  return (
    <>
      {/* soft glow */}
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-lime-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-10 h-56 w-56 rounded-full bg-lime-300/10 blur-3xl" />

      <div className={cn("relative flex h-[72px] shrink-0 items-center", collapsed ? "justify-center" : "justify-between pl-5 pr-3")}>
        <Link href="/user" className="flex items-center gap-3" title="WasteZero home">
          <LogoMark />
          {!collapsed && <Wordmark />}
        </Link>
        {!collapsed && onToggle && (
          <button
            type="button"
            onClick={onToggle}
            title="Collapse sidebar"
            className="grid h-9 w-9 place-items-center rounded-xl text-lime-700 transition hover:bg-lime-100"
          >
            <PanelLeftClose className="h-[18px] w-[18px]" />
          </button>
        )}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-9 w-9 place-items-center rounded-xl text-lime-700 transition hover:bg-lime-100"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {collapsed && onToggle && (
        <button
          type="button"
          onClick={onToggle}
          title="Expand sidebar"
          className="relative mx-auto mb-2 grid h-9 w-9 place-items-center rounded-xl text-lime-700 transition hover:bg-lime-100"
        >
          <PanelLeftOpen className="h-[18px] w-[18px]" />
        </button>
      )}

      <nav className={cn("relative flex-1 overflow-y-auto pb-4 scrollbar-none", collapsed ? "px-3" : "px-4")}>
        {groups.map((group, i) => (
          <div key={group.label} className="mt-3 first:mt-0">
            {collapsed ? (
              i > 0 && <div className="mx-auto my-3 h-px w-6 bg-ink-900/10" />
            ) : (
              <p className="px-3 pb-1.5 pt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-ink-400">{group.label}</p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <NavLink key={item.href} item={item} pathname={pathname} collapsed={collapsed} />
              ))}
            </div>
          </div>
        ))}

        {!collapsed && (
          <div className="relative mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-lime-100 to-lime-200 p-4 text-ink">
            <Sprout className="absolute -right-3 -top-2 h-20 w-20 rotate-12 text-ink/10" />
            <p className="font-display text-[15px] font-semibold leading-snug">Spotted litter nearby?</p>
            <p className="mt-1 text-xs leading-relaxed text-ink/70">Report it in under a minute and earn 10 points.</p>
            <Link
              href="/user/report"
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-lime-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:gap-2.5"
            >
              Report now <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}

        <div className="mt-5 border-t border-ink-900/10 pt-4">
          {!collapsed && (
            <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ink-400">Account</p>
          )}
          <div className="space-y-0.5">
            {account.map((item) => (
              <NavLink key={item.href} item={item} pathname={pathname} collapsed={collapsed} />
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}

type SidebarProps = {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onClose: () => void;
};

export default function Sidebar({ collapsed, onToggle, mobileOpen, onClose }: SidebarProps) {
  return (
    <>
      <aside
        className={cn(
          "fixed inset-y-3 left-3 z-40 hidden flex-col overflow-hidden rounded-[28px] border border-lime-700/10 bg-white text-ink shadow-soft transition-[width] duration-300 ease-out lg:flex",
          collapsed ? "w-[76px]" : "w-[256px]"
        )}
      >
        <Panel collapsed={collapsed} onToggle={onToggle} />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm animate-in fade-in-0" onClick={onClose} />
          <aside className="absolute inset-y-2 left-2 flex w-[min(290px,calc(100vw-1rem))] flex-col overflow-hidden rounded-[28px] bg-white text-ink shadow-lift animate-in slide-in-from-left duration-300">
            <Panel collapsed={false} onClose={onClose} />
          </aside>
        </div>
      )}
    </>
  );
}
