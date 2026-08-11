import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/metric-card";
import { StatusBadge } from "@/components/status-badge";

const licenses = [
  { name: "Northwind Commercial License", licensor: "Northwind Logistics", licensee: "FinTech Labs", asset: "Autonomous Routing Algorithm", start: "2024-03-01", expiration: "2027-03-01", renewal: "Quarterly", scope: "North America", status: "Active" },
  { name: "Aurora Materials Supply License", licensor: "Aurora Materials", licensee: "Meridian Capital", asset: "Battery Cooling System", start: "2025-01-01", expiration: "2026-12-31", renewal: "Annually", scope: "EU", status: "Under Review" },
  { name: "Cascade OEM Agreement", licensor: "Cascade Software", licensee: "Brightline Media", asset: "Workflow Platform", start: "2023-11-10", expiration: "2028-11-10", renewal: "Biannually", scope: "Global", status: "Active" },
];

export default function LicensesPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">License management</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Commercial agreements and IP usage</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <MetricCard title="Active licenses" value="18" description="In force across business units" trend="+2" accent="low" />
          <MetricCard title="Review needed" value="3" description="Near-term renewal or compliance review" trend="+1" accent="medium" />
          <MetricCard title="Global scope" value="7" description="Cross-border licenses monitored" trend="Stable" accent="navy" />
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          {licenses.map((license) => (
            <div key={license.name} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{license.name}</h3>
                  <p className="mt-2 text-sm text-slate-600">{license.asset}</p>
                </div>
                <StatusBadge status={license.status} />
              </div>
              <dl className="mt-6 space-y-3 text-sm text-slate-700">
                <div className="flex justify-between"><dt className="text-slate-500">Licensor</dt><dd className="font-medium text-slate-900">{license.licensor}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Licensee</dt><dd className="font-medium text-slate-900">{license.licensee}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Start</dt><dd>{new Date(license.start).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Expiration</dt><dd>{new Date(license.expiration).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Renewal</dt><dd>{license.renewal}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Scope</dt><dd>{license.scope}</dd></div>
              </dl>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
