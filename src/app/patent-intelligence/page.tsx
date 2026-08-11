"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink, Gavel, Search } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { MetricCard } from "@/components/metric-card";
import { LitigationSearchResponse, PatentSearchResponse } from "@/types";

const DEFAULT_QUERY = "Machine-learning system for detecting fraudulent financial transactions.";

function formatDate(value: string): string {
  if (!value) return "Unknown date";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function PatentIntelligencePage() {
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [patents, setPatents] = useState<PatentSearchResponse | null>(null);
  const [litigation, setLitigation] = useState<LitigationSearchResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const runSearch = async (searchQuery: string) => {
    setLoading(true);
    setError(null);
    try {
      const [patentsRes, litigationRes] = await Promise.all([
        fetch(`/api/patents/search?q=${encodeURIComponent(searchQuery)}`),
        fetch(`/api/litigation/search?q=${encodeURIComponent(searchQuery)}`),
      ]);
      if (!patentsRes.ok || !litigationRes.ok) throw new Error("Search failed");
      setPatents(await patentsRes.json());
      setLitigation(await litigationRes.json());
    } catch {
      setError("Search failed — check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runSearch(DEFAULT_QUERY);
  }, []);

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    if (query.trim()) runSearch(query);
  };

  const results = patents?.results ?? [];
  const averageSimilarity = useMemo(
    () => (results.length > 0 ? Math.round(results.reduce((sum, item) => sum + item.similarity, 0) / results.length) : 0),
    [results]
  );

  const patentSourceLabel = patents?.source === "uspto" ? "Live USPTO data" : "Sample data";
  const litigationSourceLabel = litigation?.source === "courtlistener" ? "Live CourtListener data" : "Sample data";

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8a6b4b]">Patent intelligence</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#2f241d]">Patent & litigation search</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <MetricCard title="Patent results" value={String(results.length)} description={patentSourceLabel} trend={patents?.source === "uspto" ? "Live" : "Sample"} accent="navy" />
          <MetricCard title="Average relevance" value={`${averageSimilarity}%`} description="Keyword match against your query" trend="—" accent="high" />
          <MetricCard title="Related cases" value={String(litigation?.totalCount ?? 0)} description={litigationSourceLabel} trend={litigation?.source === "courtlistener" ? "Live" : "Sample"} accent="low" />
        </div>

        <div className="rounded-[28px] border border-[#e3d3b8] bg-[#fffaf2] p-6 shadow-[0_18px_50px_rgba(47,36,29,0.06)]">
          <form onSubmit={handleSearch} className="flex flex-col gap-3 md:flex-row">
            <label className="flex flex-1 items-center gap-2 rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] px-3 py-3 text-sm text-[#6f5d4d]">
              <Search className="h-4 w-4" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Describe your invention or technology..." className="w-full bg-transparent outline-none" />
            </label>
            <button type="submit" disabled={loading} className="rounded-full bg-[#4e3422] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#3a271a] disabled:opacity-60">
              {loading ? "Searching..." : "Search patents"}
            </button>
          </form>

          {patents?.note && (
            <div className="mt-4 rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] px-4 py-3 text-sm text-[#8a6b4b]">{patents.note}</div>
          )}
          {error && (
            <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
          )}

          <div className="mt-6 grid gap-4">
            {loading && results.length === 0 ? (
              <div className="rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] p-5 text-sm text-[#6f5d4d]">Searching patent records...</div>
            ) : (
              results.map((result) => (
                <div key={result.patentNumber} className="rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a6b4b]">{result.patentNumber}</p>
                      <h3 className="mt-2 text-xl font-semibold text-[#2f241d]">{result.title}</h3>
                      <p className="mt-2 text-sm text-[#6f5d4d]">Applicant: {result.applicant} • Filed {formatDate(result.filingDate)}</p>
                      <p className="mt-1 text-xs text-[#8a6b4b]">{result.category}</p>
                    </div>
                    <div className="rounded-full border border-[#e3d3b8] bg-[#fffaf2] px-3 py-1 text-sm font-semibold text-[#4e3422]">
                      Relevance {result.similarity}%
                    </div>
                  </div>
                  {result.overlapTags.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {result.overlapTags.map((tag) => (
                        <span key={tag} className="rounded-full bg-[#fffaf2] px-3 py-1 text-xs font-medium text-[#6f5d4d] ring-1 ring-[#e3d3b8]">{tag}</span>
                      ))}
                    </div>
                  )}
                  <div className="mt-4 h-2 rounded-full bg-[#efe2ca]">
                    <div className="h-2 rounded-full bg-[#4e3422]" style={{ width: `${result.similarity}%` }} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-[28px] border border-[#e3d3b8] bg-[#fffaf2] p-6 shadow-[0_18px_50px_rgba(47,36,29,0.06)]">
          <div className="flex items-center gap-2">
            <Gavel className="h-5 w-5 text-[#8a6b4b]" />
            <h3 className="text-xl font-semibold text-[#2f241d]">Related litigation</h3>
            <span className="ml-auto rounded-full border border-[#e3d3b8] bg-[#f7efe3] px-3 py-1 text-xs font-medium text-[#8a6b4b]">{litigationSourceLabel}</span>
          </div>

          {litigation?.note && (
            <div className="mt-4 rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] px-4 py-3 text-sm text-[#8a6b4b]">{litigation.note}</div>
          )}

          <div className="mt-4 grid gap-3">
            {(litigation?.results ?? []).map((item) => (
              <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] p-4 transition hover:border-[#c9b391]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-[#2f241d] group-hover:underline">{item.caseName}</p>
                    <p className="mt-1 text-sm text-[#6f5d4d]">
                      {item.court}
                      {item.docketNumber ? ` • Docket ${item.docketNumber}` : ""} • Filed {formatDate(item.dateFiled)}
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#8a6b4b]" />
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#e3d3b8] bg-[#f7efe3] p-4 text-sm leading-7 text-[#6f5d4d]">
          Patent and litigation results are for informational and research purposes only and do not constitute legal advice or a determination of infringement. Patent data: USPTO Open Data Portal. Litigation data: CourtListener (Free Law Project).
        </div>
      </div>
    </AppShell>
  );
}
