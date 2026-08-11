import { type NextRequest } from "next/server";
import { PatentSearchResponse, PatentSearchResult } from "@/types";
import { extractKeywords, matchedTags, relevanceScore } from "@/lib/search-terms";

const USPTO_SEARCH_URL = "https://api.uspto.gov/api/v1/patent/applications/search";

const sampleResults: PatentSearchResult[] = [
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

interface UsptoApplication {
  applicationNumberText?: string;
  applicationMetaData?: {
    inventionTitle?: string;
    filingDate?: string;
    patentNumber?: string;
    firstApplicantName?: string;
    applicationTypeLabelName?: string;
    applicationStatusDescriptionText?: string;
    applicantBag?: Array<{ applicantNameText?: string }>;
  };
}

function sampleResponse(note: string): PatentSearchResponse {
  return { source: "sample", results: sampleResults, note };
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";
  if (!query) {
    return Response.json({ error: "Missing query parameter: q" }, { status: 400 });
  }

  const apiKey = process.env.USPTO_API_KEY;
  if (!apiKey) {
    return Response.json(
      sampleResponse("Live USPTO search is disabled — set the USPTO_API_KEY environment variable (free key at data.uspto.gov) to enable it.")
    );
  }

  const keywords = extractKeywords(query);
  const searchText = keywords.length > 0 ? keywords.join(" ") : query;

  try {
    const url = `${USPTO_SEARCH_URL}?q=${encodeURIComponent(searchText)}&limit=12`;
    const upstream = await fetch(url, {
      headers: { "X-API-KEY": apiKey, Accept: "application/json" },
      signal: AbortSignal.timeout(15000),
    });

    if (!upstream.ok) {
      return Response.json(sampleResponse(`USPTO API returned ${upstream.status} — showing sample data.`));
    }

    const data = await upstream.json();
    const applications: UsptoApplication[] = data?.patentFileWrapperDataBag ?? [];

    const results: PatentSearchResult[] = applications
      .map((app) => {
        const meta = app.applicationMetaData ?? {};
        const title = meta.inventionTitle ?? "Untitled application";
        const searchable = `${title} ${meta.firstApplicantName ?? ""}`;
        return {
          patentNumber: meta.patentNumber
            ? `US ${meta.patentNumber}`
            : `App ${app.applicationNumberText ?? "unknown"}`,
          title,
          applicant:
            meta.firstApplicantName ??
            meta.applicantBag?.[0]?.applicantNameText ??
            "Unknown applicant",
          filingDate: meta.filingDate ?? "",
          category: meta.applicationStatusDescriptionText ?? meta.applicationTypeLabelName ?? "Patent application",
          similarity: relevanceScore(keywords, searchable),
          overlapTags: matchedTags(keywords, searchable),
        };
      })
      .sort((a, b) => b.similarity - a.similarity);

    return Response.json({ source: "uspto", results } satisfies PatentSearchResponse);
  } catch {
    return Response.json(sampleResponse("USPTO API is unreachable — showing sample data."));
  }
}
