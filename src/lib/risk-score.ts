import { RiskFactorBreakdown, RiskLevel } from "@/types";

// This is the ONLY place the risk-scoring weights are defined. If the model changes,
// every asset's score updates automatically — nothing else in the app hardcodes a number.
const WEIGHTS = {
  infringementRisk: 0.3,
  businessImpact: 0.25,
  licensingRisk: 0.15,
  ownershipRisk: 0.1,
  documentationRisk: 0.1,
  deadlineRisk: 0.1,
} as const;

export function calculateRiskScore(factors: RiskFactorBreakdown): number {
  const weighted =
    factors.infringementRisk * WEIGHTS.infringementRisk +
    factors.businessImpact * WEIGHTS.businessImpact +
    factors.licensingRisk * WEIGHTS.licensingRisk +
    factors.ownershipRisk * WEIGHTS.ownershipRisk +
    factors.documentationRisk * WEIGHTS.documentationRisk +
    factors.deadlineRisk * WEIGHTS.deadlineRisk;

  return Math.round(weighted);
}

export function getRiskLevel(score: number): RiskLevel {
  if (score >= 85) return "Critical";
  if (score >= 65) return "High";
  if (score >= 35) return "Medium";
  return "Low";
}

export const WEIGHT_TABLE = WEIGHTS;
