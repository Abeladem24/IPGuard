"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/metric-card";
import { ipAssets } from "@/data/assets";
import { calculateRiskScore, getRiskLevel } from "@/lib/risk-score";
import { RiskFactorBreakdown, RiskAssessment } from "@/types";
import { StatusBadge } from "@/components/status-badge";

const initialFactors: RiskFactorBreakdown = {
  infringementRisk: 72,
  businessImpact: 68,
  licensingRisk: 54,
  ownershipRisk: 41,
  documentationRisk: 58,
  deadlineRisk: 49,
};

const initialAssessment: RiskAssessment = {
  id: "assessment-001",
  assetId: "US-8847291",
  ipType: "Patent",
  jurisdiction: "United States",
  factors: initialFactors,
  score: calculateRiskScore(initialFactors),
  level: getRiskLevel(calculateRiskScore(initialFactors)),
  recommendedActions: [
    "Conduct additional infringement review",
    "Verify ownership documentation",
    "Review licensing agreements",
    "Escalate to legal/compliance",
  ],
  createdDate: "2026-08-10",
};

export default function RiskAssessmentsPage() {
  const [assetId, setAssetId] = useState(initialAssessment.assetId);
  const [ipType, setIpType] = useState(initialAssessment.ipType);
  const [jurisdiction, setJurisdiction] = useState(initialAssessment.jurisdiction);
  const [factors, setFactors] = useState<RiskFactorBreakdown>(initialAssessment.factors);
  const [assessment, setAssessment] = useState<RiskAssessment>(initialAssessment);

  const score = useMemo(() => calculateRiskScore(factors), [factors]);
  const level = useMemo(() => getRiskLevel(score), [score]);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextAssessment: RiskAssessment = {
      id: `assessment-${Date.now()}`,
      assetId,
      ipType,
      jurisdiction,
      factors,
      score,
      level,
      recommendedActions: [
        "Conduct additional infringement review",
        "Verify ownership documentation",
        "Review applicable licensing agreements",
        "Escalate to legal/compliance team",
        "Review upcoming filing deadline",
      ],
      createdDate: new Date().toISOString().slice(0, 10),
    };
    setAssessment(nextAssessment);
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8a6b4b]">Risk assessments</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#2f241d]">Create and evaluate IP exposure</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <MetricCard title="Latest assessment" value={`${assessment.score}/100`} description={`${assessment.level} risk`} trend="Updated now" accent={assessment.level === "Critical" ? "critical" : assessment.level === "High" ? "high" : assessment.level === "Medium" ? "medium" : "low"} />
          <MetricCard title="Assets reviewed" value="12" description="Assessments completed this quarter" trend="+3" accent="navy" />
          <MetricCard title="Open recommendations" value="5" description="Actions pending legal review" trend="+1" accent="medium" />
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <form onSubmit={handleSubmit} className="rounded-[28px] border border-[#e3d3b8] bg-[#fffaf2] p-6 shadow-[0_18px_50px_rgba(47,36,29,0.06)]">
            <h3 className="text-lg font-semibold text-[#2f241d]">New risk assessment</h3>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">
                Asset
                <select value={assetId} onChange={(event) => setAssetId(event.target.value)} className="mt-2 w-full rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] px-3 py-2 text-sm text-[#4e3422]">
                  {ipAssets.map((asset) => (
                    <option key={asset.assetId} value={asset.assetId}>{asset.assetId} • {asset.name}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium text-slate-700">
                IP type
                <select value={ipType} onChange={(event) => setIpType(event.target.value as RiskAssessment["ipType"])} className="mt-2 w-full rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] px-3 py-2 text-sm text-[#4e3422]">
                  <option value="Patent">Patent</option>
                  <option value="Trademark">Trademark</option>
                  <option value="Copyright">Copyright</option>
                  <option value="Trade Secret">Trade Secret</option>
                </select>
              </label>
              <label className="text-sm font-medium text-slate-700">
                Jurisdiction
                <input value={jurisdiction} onChange={(event) => setJurisdiction(event.target.value)} className="mt-2 w-full rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] px-3 py-2 text-sm text-[#4e3422]" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Business impact
                <input type="number" value={factors.businessImpact} onChange={(event) => setFactors((prev) => ({ ...prev, businessImpact: Number(event.target.value) }))} className="mt-2 w-full rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] px-3 py-2 text-sm text-[#4e3422]" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Potential infringement
                <input type="number" value={factors.infringementRisk} onChange={(event) => setFactors((prev) => ({ ...prev, infringementRisk: Number(event.target.value) }))} className="mt-2 w-full rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] px-3 py-2 text-sm text-[#4e3422]" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Licensing status
                <input type="number" value={factors.licensingRisk} onChange={(event) => setFactors((prev) => ({ ...prev, licensingRisk: Number(event.target.value) }))} className="mt-2 w-full rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] px-3 py-2 text-sm text-[#4e3422]" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Ownership confidence
                <input type="number" value={factors.ownershipRisk} onChange={(event) => setFactors((prev) => ({ ...prev, ownershipRisk: Number(event.target.value) }))} className="mt-2 w-full rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] px-3 py-2 text-sm text-[#4e3422]" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Documentation status
                <input type="number" value={factors.documentationRisk} onChange={(event) => setFactors((prev) => ({ ...prev, documentationRisk: Number(event.target.value) }))} className="mt-2 w-full rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] px-3 py-2 text-sm text-[#4e3422]" />
              </label>
              <label className="text-sm font-medium text-slate-700 md:col-span-2">
                Upcoming deadline
                <input type="number" value={factors.deadlineRisk} onChange={(event) => setFactors((prev) => ({ ...prev, deadlineRisk: Number(event.target.value) }))} className="mt-2 w-full rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] px-3 py-2 text-sm text-[#4e3422]" />
              </label>
            </div>
            <button type="submit" className="mt-6 rounded-full bg-[#4e3422] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#3a271a]">Calculate score</button>
          </form>

          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Assessment result</p>
                  <h3 className="mt-2 text-2xl font-semibold text-slate-900">Risk Score: {score}/100</h3>
                </div>
                <StatusBadge status={level} />
              </div>
              <p className="mt-4 text-sm leading-7 text-[#6f5d4d]">The weighted model recently calculated a {level.toLowerCase()} risk level for {assetId} based on infringement potential, business impact, licensing posture, documentation completeness, ownership certainty, and deadline pressure.</p>
            </div>

            <div className="rounded-[28px] border border-[#e3d3b8] bg-[#fffaf2] p-6 shadow-[0_18px_50px_rgba(47,36,29,0.06)]">
              <h3 className="text-lg font-semibold text-[#2f241d]">Recommended actions</h3>
              <ul className="mt-5 space-y-3 text-sm text-[#6f5d4d]">
                {assessment.recommendedActions.map((action) => (
                  <li key={action} className="rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] px-4 py-3">{action}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
