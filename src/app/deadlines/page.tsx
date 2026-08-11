import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/metric-card";

const deadlines = [
  { asset: "Fraud Detection ML System", type: "Patent renewal", dueDate: "Apr 15, 2027", party: "R&D Legal", priority: "High", status: "Due Soon" },
  { asset: "IPGuard", type: "Trademark renewal", dueDate: "Aug 21, 2027", party: "Brand Team", priority: "Medium", status: "On Track" },
  { asset: "Modular Battery Cooling System", type: "Patent filing", dueDate: "Dec 01, 2026", party: "EPO Counsel", priority: "High", status: "Due Soon" },
  { asset: "Cascade Platform Source Code", type: "Copyright registration", dueDate: "Feb 20, 2027", party: "Product Counsel", priority: "Low", status: "On Track" },
  { asset: "Proprietary Underwriting Algorithm", type: "License expiration", dueDate: "Sep 30, 2026", party: "Commercial Legal", priority: "High", status: "Overdue" },
];

function statusClasses(status: string) {
  if (status === "Overdue") return "bg-red-50 text-red-700 ring-red-200";
  if (status === "Due Soon") return "bg-orange-50 text-orange-700 ring-orange-200";
  return "bg-emerald-50 text-emerald-700 ring-emerald-200";
}

export default function DeadlinesPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Deadline management</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Upcoming IP obligations</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <MetricCard title="Overdue" value="1" description="Escalations requiring action" trend="Immediate" accent="critical" />
          <MetricCard title="Due soon" value="2" description="Next 30 days" trend="+1" accent="high" />
          <MetricCard title="On track" value="2" description="Sufficient runway remains" trend="Stable" accent="low" />
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  <th className="pb-3 pr-4">Deadline</th>
                  <th className="pb-3 pr-4">Asset</th>
                  <th className="pb-3 pr-4">Type</th>
                  <th className="pb-3 pr-4">Responsible party</th>
                  <th className="pb-3 pr-4">Priority</th>
                  <th className="pb-3 pr-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {deadlines.map((deadline) => (
                  <tr key={deadline.asset} className="border-b border-slate-100 last:border-0">
                    <td className="py-3 pr-4 font-medium text-slate-900">{deadline.dueDate}</td>
                    <td className="py-3 pr-4 text-slate-700">{deadline.asset}</td>
                    <td className="py-3 pr-4 text-slate-700">{deadline.type}</td>
                    <td className="py-3 pr-4 text-slate-700">{deadline.party}</td>
                    <td className="py-3 pr-4 text-slate-700">{deadline.priority}</td>
                    <td className="py-3 pr-4"><span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusClasses(deadline.status)}`}>{deadline.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
