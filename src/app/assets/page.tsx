import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { DataTable } from "@/components/data-table";
import { MetricCard } from "@/components/metric-card";
import { ipAssets } from "@/data/assets";

export default function AssetsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">IP Assets</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Global portfolio view</h2>
          </div>
          <Link href="/risk-assessments" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800">
            Create assessment
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <MetricCard title="Total assets" value={ipAssets.length.toString()} description="Across patents, trademarks, copyrights, and trade secrets" trend="+8%" accent="navy" />
          <MetricCard title="High-risk holdings" value="6" description="Assets above 65/100 risk threshold" trend="+2" accent="high" />
          <MetricCard title="Upcoming renewals" value="11" description="Actions due in the next 90 days" trend="-1" accent="medium" />
        </div>

        <DataTable assets={ipAssets} />
      </div>
    </AppShell>
  );
}
