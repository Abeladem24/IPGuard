"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/metric-card";
import { PatentSearchResult } from "@/types";

const seedResults: PatentSearchResult[] = [
  {
    patentNumber: "US 11,482,921",
    title: "Fraud Detection Using Machine Learning",
    applicant: "FinTech Labs",
    filingDate: "2023-11-14",
    category: "Financial Technology",
    similarity: 87,
    overlapTags: ["Machine learning", "Fraud detection", "Financial transactions"],
  },
  {
    patentNumber: "EP 4,056,321",
    title: "Graph-Based Transaction Monitoring",
    applicant: "Northstar Systems",
    filingDate: "2024-01-18",
    category: "Cybersecurity",
    similarity: 74,
    overlapTags: ["Graph analytics", "Anomaly detection", "Real-time monitoring"],
  },
  {
    patentNumber: "WO 2025/118273",
    title: "Federated Risk Scoring in Digital Finance",
    applicant: "Aurelia Instruments",
    filingDate: "2025-03-06",
    category: "AI Compliance",
    similarity: 68,
    overlapTags: ["Model governance", "Risk scoring", "Privacy preserving"],
  },
];

export default function PatentIntelligencePage() {
  const [query, setQuery] = useState("Machine-learning system for detecting fraudulent financial transactions.");
  const [results, setResults] = useState<PatentSearchResult[]>(seedResults);

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    setResults(seedResults.filter((result) => query.length > 0));
  };

  const averageSimilarity = useMemo(() => Math.round(results.reduce((sum, item) => sum + item.similarity, 0) / results.length), [results]);

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8a6b4b]">Patent intelligence</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#2f241d]">Simulated patent similarity search</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <MetricCard title="Searches today" value="24" description="Prior art review requests" trend="+4" accent="navy" />
          <MetricCard title="Average similarity" value={`${averageSimilarity}%`} description="Cross-check against live mock results" trend="+7%" accent="high" />
          <MetricCard title="Research status" value="Monitored" description="Reviewed by legal ops" trend="Stable" accent="low" />
        </div>

        <div className="rounded-[28px] border border-[#e3d3b8] bg-[#fffaf2] p-6 shadow-[0_18px_50px_rgba(47,36,29,0.06)]">
          <form onSubmit={handleSearch} className="flex flex-col gap-3 md:flex-row">
            <label className="flex flex-1 items-center gap-2 rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] px-3 py-3 text-sm text-[#6f5d4d]">
              <Search className="h-4 w-4" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Describe your invention or technology..." className="w-full bg-transparent outline-none" />
            </label>
            <button type="submit" className="rounded-full bg-[#4e3422] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#3a271a]">Search patents</button>
          </form>

          <div className="mt-6 grid gap-4">
            {results.map((result) => (
              <div key={result.patentNumber} className="rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a6b4b]">{result.patentNumber}</p>
                    <h3 className="mt-2 text-xl font-semibold text-[#2f241d]">{result.title}</h3>
                    <p className="mt-2 text-sm text-[#6f5d4d]">Applicant: {result.applicant} • Filed {new Date(result.filingDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
                  </div>
                  <div className="rounded-full border border-[#e3d3b8] bg-[#fffaf2] px-3 py-1 text-sm font-semibold text-[#4e3422]">
                    Similarity {result.similarity}%
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {result.overlapTags.map((tag) => (
                    <span key={tag} className="rounded-full bg-[#fffaf2] px-3 py-1 text-xs font-medium text-[#6f5d4d] ring-1 ring-[#e3d3b8]">{tag}</span>
                  ))}
                </div>
                <div className="mt-4 h-2 rounded-full bg-[#efe2ca]">
                  <div className="h-2 rounded-full bg-[#4e3422]" style={{ width: `${result.similarity}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] p-4 text-sm leading-7 text-[#6f5d4d]">
            Patent similarity results are for informational and research purposes only and do not constitute legal advice or a determination of infringement.
          </div>
        </div>
      </div>
    </AppShell>
  );
}
