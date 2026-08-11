import { type NextRequest } from "next/server";
import { LitigationCase, LitigationSearchResponse } from "@/types";

const COURTLISTENER_URL = "https://www.courtlistener.com/api/rest/v4/search/";

const sampleCases: LitigationCase[] = [
  {
    id: "sample-1",
    caseName: "In re '318 Patent Infringement Litigation",
    court: "District of Delaware",
    dateFiled: "2021-06-23",
    docketNumber: "1:21-md-02989",
    url: "https://www.courtlistener.com/",
  },
  {
    id: "sample-2",
    caseName: "TechCorp v. Innovate Systems",
    court: "Federal Circuit",
    dateFiled: "2023-02-10",
    docketNumber: "22-1456",
    url: "https://www.courtlistener.com/",
  },
];

interface CourtListenerResult {
  cluster_id?: number;
  caseName?: string;
  court?: string;
  court_citation_string?: string;
  dateFiled?: string;
  docketNumber?: string;
  absolute_url?: string;
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";
  if (!query) {
    return Response.json({ error: "Missing query parameter: q" }, { status: 400 });
  }

  try {
    const url = `${COURTLISTENER_URL}?q=${encodeURIComponent(query)}&type=o&order_by=score%20desc&format=json`;
    const upstream = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(15000),
    });

    if (!upstream.ok) {
      return Response.json({
        source: "sample",
        totalCount: sampleCases.length,
        results: sampleCases,
        note: `CourtListener returned ${upstream.status} — showing sample data.`,
      } satisfies LitigationSearchResponse);
    }

    const data = await upstream.json();
    const rows: CourtListenerResult[] = data?.results ?? [];

    const results: LitigationCase[] = rows.slice(0, 6).map((row, index) => ({
      id: String(row.cluster_id ?? index),
      caseName: row.caseName ?? "Unknown case",
      court: row.court ?? row.court_citation_string ?? "Unknown court",
      dateFiled: row.dateFiled ?? "",
      docketNumber: row.docketNumber ?? "",
      url: row.absolute_url ? `https://www.courtlistener.com${row.absolute_url}` : "https://www.courtlistener.com/",
    }));

    return Response.json({
      source: "courtlistener",
      totalCount: data?.count ?? results.length,
      results,
    } satisfies LitigationSearchResponse);
  } catch {
    return Response.json({
      source: "sample",
      totalCount: sampleCases.length,
      results: sampleCases,
      note: "CourtListener is unreachable — showing sample data.",
    } satisfies LitigationSearchResponse);
  }
}
