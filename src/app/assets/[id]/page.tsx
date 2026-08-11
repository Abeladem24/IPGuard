import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/metric-card";
import { RiskBadge } from "@/components/risk-badge";
import { StatusBadge } from "@/components/status-badge";
import { ipAssets } from "@/data/assets";
import { getRiskLevel } from "@/lib/risk-score";

interface AssetDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function AssetDetailPage({ params }: AssetDetailPageProps) {
  const { id } = await params;
  const asset = ipAssets.find((item) => item.id === id);

  if (!asset) {
    notFound();
  }

  const level = getRiskLevel(asset.riskScore);

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8a6b4b]">Asset detail</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#2f241d]">{asset.name}</h2>
          </div>
          <Link href="/assets" className="rounded-full border border-[#e3d3b8] bg-[#fffaf2] px-4 py-2 text-sm font-medium text-[#4e3422] transition hover:bg-[#f6efe7]">
            Back to portfolio
          </Link>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8a6b4b]">Asset overview</p>
                <div className="mt-3 flex items-center gap-3">
                  <h3 className="text-2xl font-semibold text-[#2f241d]">{asset.assetId}</h3>
                  <RiskBadge score={asset.riskScore} />
                </div>
              </div>
              <StatusBadge status={asset.status} />
            </div>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] p-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a6b4b]">Owner</dt>
                <dd className="mt-2 text-sm font-medium text-[#2f241d]">{asset.owner}</dd>
              </div>
              <div className="rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] p-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a6b4b]">Jurisdiction</dt>
                <dd className="mt-2 text-sm font-medium text-[#2f241d]">{asset.jurisdiction}</dd>
              </div>
              <div className="rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] p-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a6b4b]">Created</dt>
                <dd className="mt-2 text-sm font-medium text-[#2f241d]">{new Date(asset.createdDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</dd>
              </div>
              <div className="rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] p-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8a6b4b]">Expiration</dt>
                <dd className="mt-2 text-sm font-medium text-[#2f241d]">{asset.expirationDate}</dd>
              </div>
            </dl>

            <div className="mt-8 rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] p-5">
              <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a6b4b]">Description</h4>
              <p className="mt-3 text-sm leading-7 text-[#6f5d4d]">{asset.description}</p>
            </div>
          </div>

          <div className="space-y-6">
            <MetricCard title="Risk score" value={`${asset.riskScore} / 100`} description={`${level} risk`} trend="Weighted model" accent={level === "Critical" ? "critical" : level === "High" ? "high" : level === "Medium" ? "medium" : "low"} />

            <div className="rounded-[28px] border border-[#e3d3b8] bg-[#fffaf2] p-6 shadow-[0_18px_50px_rgba(47,36,29,0.06)]">
              <h3 className="text-lg font-semibold text-[#2f241d]">Risk factors</h3>
              <div className="mt-5 space-y-4">
                {[
                  { label: "Potential competitor overlap", value: asset.riskFactors.infringementRisk },
                  { label: "Licensing status", value: asset.riskFactors.licensingRisk },
                  { label: "Expiration proximity", value: asset.riskFactors.deadlineRisk },
                  { label: "Documentation completeness", value: asset.riskFactors.documentationRisk },
                  { label: "Ownership verification", value: asset.riskFactors.ownershipRisk },
                ].map((factor) => (
                  <div key={factor.label}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-[#6f5d4d]">{factor.label}</span>
                      <span className="font-semibold text-[#2f241d]">{factor.value}/100</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-slate-900" style={{ width: `${factor.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
