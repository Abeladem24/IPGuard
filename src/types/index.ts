// Core domain types for IPGuard.
// These describe the *shape* every page reads and writes. Defining them here, once,
// means every component that touches an IPAsset gets autocomplete + error-checking
// for free — instead of every page guessing at field names.

export type IPAssetType = "Patent" | "Trademark" | "Copyright" | "Trade Secret";

export type AssetStatus = "Active" | "Pending" | "Expired" | "Under Review";

export type RiskLevel = "Critical" | "High" | "Medium" | "Low";

// The six weighted inputs to the risk-scoring formula, each scored 0-100.
// Weights live in src/lib/risk-score.ts — this type only describes the shape.
export interface RiskFactorBreakdown {
  infringementRisk: number;
  businessImpact: number;
  licensingRisk: number;
  ownershipRisk: number;
  documentationRisk: number;
  deadlineRisk: number;
}

export interface IPAsset {
  id: string;            // internal key, used in URLs: /ip-assets/[id]
  assetId: string;        // human-readable filing ID, e.g. "US-8847291"
  name: string;
  type: IPAssetType;
  jurisdiction: string;
  owner: string;
  status: AssetStatus;
  createdDate: string;     // ISO date string: "2024-03-11"
  expirationDate: string;
  nextDeadline: string;
  riskFactors: RiskFactorBreakdown;
  riskScore: number;       // derived from riskFactors — see src/lib/risk-score.ts
  description: string;
}

// --- Types for later stages (defined now so the full data model is visible up front) ---

export interface RiskAssessment {
  id: string;
  assetId: string;
  ipType: IPAssetType;
  jurisdiction: string;
  factors: RiskFactorBreakdown;
  score: number;
  level: RiskLevel;
  recommendedActions: string[];
  createdDate: string;
}

export type ComplianceControlStatus =
  | "Compliant"
  | "Needs Review"
  | "Non-Compliant"
  | "Not Applicable";

export interface ComplianceControl {
  id: string;
  name: string;
  category: string;
  status: ComplianceControlStatus;
  owner: string;
  lastReviewed: string;
  nextReview: string;
  evidence: string[];
}

export type DeadlinePriority = "High" | "Medium" | "Low";
export type DeadlineStatus = "Overdue" | "Due Soon" | "On Track";

export interface Deadline {
  id: string;
  assetId: string;
  assetName: string;
  type: string;
  dueDate: string;
  responsibleParty: string;
  priority: DeadlinePriority;
  status: DeadlineStatus;
}

export interface License {
  id: string;
  name: string;
  licensor: string;
  licensee: string;
  assetId: string;
  startDate: string;
  expirationDate: string;
  renewalTerms: string;
  geographicScope: string;
  status: AssetStatus;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  targetType: string;
  targetId: string;
}

export interface PatentSearchResult {
  patentNumber: string;
  title: string;
  applicant: string;
  filingDate: string;
  category: string;
  similarity: number; // 0-100
  overlapTags: string[];
}

// Wire format returned by /api/patents/search — `source` tells the UI whether
// results came from the live USPTO API or the built-in sample set.
export interface PatentSearchResponse {
  source: "uspto" | "sample";
  results: PatentSearchResult[];
  note?: string;
}

export interface LitigationCase {
  id: string;
  caseName: string;
  court: string;
  dateFiled: string;
  docketNumber: string;
  url: string;
}

export interface LitigationSearchResponse {
  source: "courtlistener" | "sample";
  totalCount: number;
  results: LitigationCase[];
  note?: string;
}
