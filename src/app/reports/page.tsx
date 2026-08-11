"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/metric-card";
import { RiskChart } from "@/components/risk-chart";
import { ipAssets } from "@/data/assets";
import { getRiskLevel } from "@/lib/risk-score";

const riskDistribution = [
  { name: "Critical" as const, value: 4, color: "#b42318" },
  { name: "High" as const, value: 14, color: "#c2410c" },
  { name: "Medium" as const, value: 37, color: "#a16207" },
  { name: "Low" as const, value: 192, color: "#15803d" },
];

export default function ReportsPage() {
  const [reportGenerated, setReportGenerated] = useState(false);
  const topRisks = useMemo(() => {
    return [...ipAssets]
      .sort((a, b) => b.riskScore - a.riskScore)
      .slice(0, 5)
      .map((asset) => ({ ...asset, level: getRiskLevel(asset.riskScore) }));
  }, []);

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Reporting</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Executive IP risk report</h2>
          </div>
          <button onClick={() => setReportGenerated(true)} className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800">
            {reportGenerated ? "Report generated" : "Generate report"}
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <MetricCard title="Total IP assets" value={ipAssets.length.toString()} description="Monitored within the platform" trend="+8%" accent="navy" />
          <MetricCard title="Total risk exposure" value="$47.3M" description="Estimated economic exposure" trend="+6%" accent="high" />
          <MetricCard title="High-risk assets" value="6" description="Above 65/100" trend="+2" accent="critical" />
          <MetricCard title="Upcoming deadlines" value="12" description="In the next 30 days" trend="-1" accent="medium" />
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <RiskChart data={riskDistribution} />

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">Top risks</h3>
            <div className="mt-5 space-y-3">
              {topRisks.map((asset) => (
                <div key={asset.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{asset.name}</p>
                      <p className="mt-1 text-xs text-slate-500">{asset.assetId}</p>
                    </div>
                    <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">{asset.level}</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">{asset.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Recommended actions</h3>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            <li className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">Escalate the highest-risk patent and trade-secret portfolios to the legal and security teams.</li>
            <li className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">Review ownership documentation for assets with low confidence and pending deadlines.</li>
            <li className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">Refresh licensing agreements and compliance controls where renewal windows are less than 90 days away.</li>
            <li className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">Prepare a board-level summary for portfolios that exceed the enterprise risk threshold.</li>
          </ul>
        </div>
      </div>
    </AppShell>
  );
}
