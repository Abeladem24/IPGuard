import { AppShell } from "@/components/app-shell";

const auditLog = [
  { timestamp: "Aug 10, 2026", actor: "M. Chen", action: "Updated patent US-8847291", targetType: "Asset", targetId: "US-8847291" },
  { timestamp: "Aug 09, 2026", actor: "L. Rodriguez", action: "Created risk assessment", targetType: "Assessment", targetId: "A-104" },
  { timestamp: "Aug 08, 2026", actor: "J. Patel", action: "Updated trademark deadline", targetType: "Deadline", targetId: "TM-2026-4421" },
  { timestamp: "Aug 07, 2026", actor: "N. Brooks", action: "Marked control complete", targetType: "Compliance", targetId: "Patent Ownership Verification" },
];

export default function AuditLogPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Activity log</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Enterprise audit trail</h2>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  <th className="pb-3 pr-4">Timestamp</th>
                  <th className="pb-3 pr-4">Actor</th>
                  <th className="pb-3 pr-4">Action</th>
                  <th className="pb-3 pr-4">Target</th>
                </tr>
              </thead>
              <tbody>
                {auditLog.map((entry) => (
                  <tr key={`${entry.timestamp}-${entry.action}`} className="border-b border-slate-100 last:border-0">
                    <td className="py-3 pr-4 font-medium text-slate-900">{entry.timestamp}</td>
                    <td className="py-3 pr-4 text-slate-700">{entry.actor}</td>
                    <td className="py-3 pr-4 text-slate-700">{entry.action}</td>
                    <td className="py-3 pr-4 text-slate-700">{entry.targetType}: {entry.targetId}</td>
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
