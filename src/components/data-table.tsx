"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import { ArrowUpDown, Search } from "lucide-react";
import { IPAsset, RiskLevel } from "@/types";
import { RiskBadge } from "@/components/risk-badge";
import { StatusBadge } from "@/components/status-badge";

interface DataTableProps {
  assets: IPAsset[];
  activeRiskFilter?: RiskLevel | null;
  onRiskFilterChange?: (level: RiskLevel | null) => void;
}

export function DataTable({ assets, activeRiskFilter, onRiskFilterChange }: DataTableProps) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [jurisdiction, setJurisdiction] = useState("All");
  const [riskBand, setRiskBand] = useState("All");
  const [sortKey, setSortKey] = useState<"deadline" | "risk">("deadline");

  const filtered = useMemo(() => {
    const normalizedQuery = query.toLowerCase();
    const effectiveRiskBand = activeRiskFilter ?? riskBand;
    const next = assets.filter((asset) => {
      const matchesQuery =
        asset.name.toLowerCase().includes(normalizedQuery) ||
        asset.assetId.toLowerCase().includes(normalizedQuery) ||
        asset.owner.toLowerCase().includes(normalizedQuery);
      const matchesType = type === "All" || asset.type === type;
      const matchesJurisdiction = jurisdiction === "All" || asset.jurisdiction === jurisdiction;
      const matchesRisk =
        effectiveRiskBand === "All" ||
        (effectiveRiskBand === "Critical" && asset.riskScore >= 85) ||
        (effectiveRiskBand === "High" && asset.riskScore >= 65 && asset.riskScore < 85) ||
        (effectiveRiskBand === "Medium" && asset.riskScore >= 35 && asset.riskScore < 65) ||
        (effectiveRiskBand === "Low" && asset.riskScore < 35);

      return matchesQuery && matchesType && matchesJurisdiction && matchesRisk;
    });

    next.sort((a, b) => {
      if (sortKey === "risk") {
        return b.riskScore - a.riskScore;
      }
      return new Date(a.nextDeadline).getTime() - new Date(b.nextDeadline).getTime();
    });

    return next;
  }, [activeRiskFilter, assets, jurisdiction, query, riskBand, sortKey, type]);

  return (
    <div className="rounded-[30px] border border-[#6b4a2f]/20 bg-[linear-gradient(145deg,#fefbf5_0%,#f4eadb_100%)] p-4 shadow-[0_22px_60px_rgba(47,36,29,0.12)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-[#2f241d]">IP portfolio intelligence</h3>
          <p className="text-sm text-[#6f5d4d]">Search, filter, sort, and inspect your critical assets.</p>
        </div>
        <div className="rounded-full border border-[#e3d3b8] bg-[#f6efe7] px-3 py-1 text-sm text-[#6f5d4d]">
          {filtered.length} visible assets
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {(["All", "Critical", "High", "Medium", "Low"] as Array<RiskLevel | "All">).map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => onRiskFilterChange?.(level === "All" ? null : level)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium ${activeRiskFilter === (level === "All" ? null : level) ? "bg-[#4e3422] text-white" : "border border-[#e3d3b8] bg-[#f7efe3] text-[#6f5d4d]"}`}
          >
            {level}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-3 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <label className="flex items-center gap-2 rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] px-3 py-2 text-sm text-[#6f5d4d]">
          <Search className="h-4 w-4" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search assets, owners, IDs"
            className="w-full bg-transparent outline-none"
          />
        </label>
        <select value={type} onChange={(event) => setType(event.target.value)} className="rounded-2xl border border-[#e3d3b8] bg-[#fffdf8] px-3 py-2 text-sm text-[#4e3422]">
          <option value="All">All types</option>
          <option value="Patent">Patent</option>
          <option value="Trademark">Trademark</option>
          <option value="Copyright">Copyright</option>
          <option value="Trade Secret">Trade Secret</option>
        </select>
        <select value={jurisdiction} onChange={(event) => setJurisdiction(event.target.value)} className="rounded-2xl border border-[#e3d3b8] bg-[#fffdf8] px-3 py-2 text-sm text-[#4e3422]">
          <option value="All">All jurisdictions</option>
          <option value="United States">United States</option>
          <option value="European Union">European Union</option>
          <option value="United Kingdom">United Kingdom</option>
          <option value="International (PCT)">International (PCT)</option>
        </select>
        <select value={riskBand} onChange={(event) => setRiskBand(event.target.value)} className="rounded-2xl border border-[#e3d3b8] bg-[#fffdf8] px-3 py-2 text-sm text-[#4e3422]">
          <option value="All">All risk levels</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-[#e3d3b8] text-left text-xs font-semibold uppercase tracking-[0.2em] text-[#8a6b4b]">
              <th className="pb-3 pr-4">Asset</th>
              <th className="pb-3 pr-4">Type</th>
              <th className="pb-3 pr-4">Jurisdiction</th>
              <th className="pb-3 pr-4">Owner</th>
              <th className="pb-3 pr-4">
                <button className="inline-flex items-center gap-1" onClick={() => setSortKey("risk")}>Risk <ArrowUpDown className="h-3.5 w-3.5" /></button>
              </th>
              <th className="pb-3 pr-4">Status</th>
              <th className="pb-3 pr-4">
                <button className="inline-flex items-center gap-1" onClick={() => setSortKey("deadline")}>Next deadline <ArrowUpDown className="h-3.5 w-3.5" /></button>
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((asset) => (
              <tr key={asset.id} className="border-b border-[#efe2ca] last:border-0">
                <td className="py-3 pr-4">
                  <Link href={`/assets/${asset.id}`} className="block">
                    <div className="font-medium text-[#2f241d]">{asset.name}</div>
                    <div className="mt-1 text-xs text-[#8a6b4b]">{asset.assetId}</div>
                  </Link>
                </td>
                <td className="py-3 pr-4 text-[#6f5d4d]">{asset.type}</td>
                <td className="py-3 pr-4 text-[#6f5d4d]">{asset.jurisdiction}</td>
                <td className="py-3 pr-4 text-[#6f5d4d]">{asset.owner}</td>
                <td className="py-3 pr-4"><RiskBadge score={asset.riskScore} /></td>
                <td className="py-3 pr-4"><StatusBadge status={asset.status} /></td>
                <td className="py-3 pr-4 text-[#6f5d4d]">{new Date(asset.nextDeadline).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
