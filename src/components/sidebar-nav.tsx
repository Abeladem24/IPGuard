"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import {
  LayoutGrid,
  ShieldCheck,
  FileSearch,
  Microscope,
  BadgeCheck,
  CalendarClock,
  ScrollText,
  BarChart3,
  Settings,
} from "lucide-react";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { href: "/assets", label: "IP Assets", icon: ShieldCheck },
  { href: "/risk-assessments", label: "Risk Assessments", icon: FileSearch },
  { href: "/patent-intelligence", label: "Patent Intelligence", icon: Microscope },
  { href: "/compliance", label: "Compliance", icon: BadgeCheck },
  { href: "/deadlines", label: "Deadlines", icon: CalendarClock },
  { href: "/licenses", label: "Licenses", icon: ScrollText },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/audit-log", label: "Audit Log", icon: ShieldCheck },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-72 shrink-0 border-r border-[#5a3f2c]/30 bg-[linear-gradient(140deg,#130d09_0%,#2d1e14_45%,#4b3426_100%)] p-6 text-[#f7ebdc] lg:flex lg:flex-col">
      <div className="mb-8 rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.2),_transparent_60%)] p-4 shadow-[0_18px_45px_rgba(0,0,0,0.24)]">
        <div className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#d9b98b]">
          IPGuard
        </div>
        <h2 className="mt-2 text-xl font-semibold tracking-tight text-white">
          Risk & Compliance
        </h2>
        <p className="mt-2 text-sm text-[#e7d2b7]">
          Bloomberg-style intelligence for IP governance.
        </p>
      </div>

      <nav className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(item.href + "/");

          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                active
                  ? "bg-white/15 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]"
                  : "text-[#e7d2b7] hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-white/10 bg-white/10 p-4 text-sm text-[#f1dfc2]">
        <p className="font-medium text-white">Legal disclaimer</p>
        <p className="mt-2 leading-6">
          IPGuard provides informational risk-management tools and does not provide legal advice.
        </p>
      </div>
    </aside>
  );
}
