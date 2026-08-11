import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";

const settings = [
  { name: "Audit log retention", value: "7 years", status: "Compliant" },
  { name: "Access control", value: "SAML + MFA", status: "Compliant" },
  { name: "Evidence repository", value: "Connected", status: "Needs Review" },
  { name: "Data residency", value: "U.S. and EU", status: "Compliant" },
];

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Settings</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Governance controls and platform configuration</h2>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 md:grid-cols-2">
            {settings.map((setting) => (
              <div key={setting.name} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold text-slate-900">{setting.name}</h3>
                  <StatusBadge status={setting.status} />
                </div>
                <p className="mt-3 text-sm text-slate-600">{setting.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
