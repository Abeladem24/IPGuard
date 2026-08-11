import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/metric-card";
import { StatusBadge } from "@/components/status-badge";

const controls = [
  { category: "Patent Compliance", score: 92, issues: 2, controls: 24, lastReview: "July 18, 2026", owner: "Legal Operations" },
  { category: "Trademark Compliance", score: 88, issues: 3, controls: 19, lastReview: "July 12, 2026", owner: "Brand Protection" },
  { category: "Copyright Compliance", score: 90, issues: 1, controls: 16, lastReview: "June 29, 2026", owner: "Product Counsel" },
  { category: "Trade Secret Controls", score: 81, issues: 4, controls: 13, lastReview: "July 02, 2026", owner: "Security Governance" },
  { category: "Licensing Compliance", score: 85, issues: 2, controls: 18, lastReview: "June 25, 2026", owner: "Commercial Legal" },
  { category: "Documentation", score: 95, issues: 1, controls: 21, lastReview: "July 20, 2026", owner: "IP Operations" },
];

export default function CompliancePage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Compliance center</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Enterprise compliance posture</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <MetricCard title="Overall compliance" value="89%" description="Weighted by governance maturity" trend="+3%" accent="low" />
          <MetricCard title="Open issues" value="13" description="Control gaps across business units" trend="-2" accent="medium" />
          <MetricCard title="Controls reviewed" value="111" description="Reviewed in the last 90 days" trend="+8" accent="navy" />
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          {controls.map((control) => (
            <div key={control.category} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{control.category}</h3>
                  <p className="mt-2 text-sm text-slate-600">Owner: {control.owner}</p>
                </div>
                <StatusBadge status={control.score >= 90 ? "Compliant" : control.score >= 80 ? "Needs Review" : "Non-Compliant"} />
              </div>
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <span className="text-sm text-slate-600">Compliance score</span>
                  <span className="text-xl font-semibold text-slate-900">{control.score}%</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <span className="text-sm text-slate-600">Open issues</span>
                  <span className="text-sm font-semibold text-slate-900">{control.issues}</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <span className="text-sm text-slate-600">Controls</span>
                  <span className="text-sm font-semibold text-slate-900">{control.controls}</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <span className="text-sm text-slate-600">Last review</span>
                  <span className="text-sm font-semibold text-slate-900">{control.lastReview}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
