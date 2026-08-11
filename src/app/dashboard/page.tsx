"use client";

import { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/metric-card";
import { RiskChart } from "@/components/risk-chart";
import { DataTable } from "@/components/data-table";
import { ipAssets } from "@/data/assets";
import { getRiskLevel } from "@/lib/risk-score";
import { RiskLevel } from "@/types";

const riskDistribution = [
  { name: "Critical" as const, value: 4, color: "#b42318" },
  { name: "High" as const, value: 14, color: "#c2410c" },
  { name: "Medium" as const, value: 37, color: "#a16207" },
  { name: "Low" as const, value: 192, color: "#15803d" },
];

export default function DashboardPage() {
  const [activeRiskLevel, setActiveRiskLevel] = useState<RiskLevel | null>(null);
  const highRiskAssets = ipAssets.filter((asset) => getRiskLevel(asset.riskScore) === "High" || getRiskLevel(asset.riskScore) === "Critical").length;

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Executive overview</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">IPGuard command center</h2>
          </div>
          <Link href="/risk-assessments" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800">
            New assessment
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard title="Total IP assets" value={ipAssets.length.toString()} description="Patents, trademarks, copyrights, and trade secrets" trend="+8%" accent="navy" />
          <MetricCard title="High-risk assets" value={highRiskAssets.toString()} description="Assets above the enterprise risk threshold" trend="+2" accent="high" />
          <MetricCard title="Upcoming deadlines" value="12" description="Next 30 days" trend="-1" accent="medium" />
          <MetricCard title="Open compliance issues" value="7" description="Controls requiring review" trend="+1" accent="critical" />
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <RiskChart data={riskDistribution} activeLevel={activeRiskLevel} onSelectLevel={setActiveRiskLevel} />
          <div className="rounded-[30px] border border-[#6b4a2f]/20 bg-[linear-gradient(145deg,#fefbf5_0%,#f4eadb_100%)] p-6 shadow-[0_22px_60px_rgba(47,36,29,0.12)]">
            <h3 className="text-lg font-semibold text-[#2f241d]">Operational highlights</h3>
            <div className="mt-5 space-y-3">
              {[
                { label: "Patent intelligence searches", value: "24 today" },
                { label: "Risk assessments completed", value: "12 this month" },
                { label: "Compliance controls reviewed", value: "111 in 90 days" },
                { label: "Audit log activity", value: "17 updates this week" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] px-4 py-3">
                  <span className="text-sm text-[#6f5d4d]">{item.label}</span>
                  <span className="text-sm font-semibold text-[#2f241d]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <DataTable assets={ipAssets} activeRiskFilter={activeRiskLevel} onRiskFilterChange={setActiveRiskLevel} />
      </div>
    </AppShell>
  );
}
