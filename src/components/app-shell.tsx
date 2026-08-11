import { SidebarNav } from "@/components/sidebar-nav";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-transparent">
      <SidebarNav />
      <div className="flex-1">
        <header className="border-b border-[#5a3f2c]/20 bg-[#1f1712]/95 px-6 py-4 text-[#f7ebdc] shadow-[0_8px_32px_rgba(20,12,8,0.25)] backdrop-blur sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#cfa56e]">
                Intellectual Property Risk & Compliance
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
                IPGuard
              </h1>
            </div>
            <div className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-sm text-[#f0dfc6] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
              Enterprise monitoring • Live oversight
            </div>
          </div>
        </header>
        <main className="p-6 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
