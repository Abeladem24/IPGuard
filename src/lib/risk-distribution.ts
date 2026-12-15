import { IPAsset, RiskLevel } from "@/types";
import { getRiskLevel } from "@/lib/risk-score";

const LEVEL_COLORS: Record<RiskLevel, string> = {
  Critical: "#b42318",
  High: "#c2410c",
  Medium: "#a16207",
  Low: "#15803d",
};

const LEVEL_ORDER: RiskLevel[] = ["Critical", "High", "Medium", "Low"];

// Counts each asset into its risk tier, so the chart always matches the portfolio.
export function getRiskDistribution(assets: IPAsset[]) {
  const counts: Record<RiskLevel, number> = { Critical: 0, High: 0, Medium: 0, Low: 0 };
  for (const asset of assets) {
    counts[getRiskLevel(asset.riskScore)] += 1;
  }
  return LEVEL_ORDER.map((name) => ({ name, value: counts[name], color: LEVEL_COLORS[name] }));
}

export function countHighRiskAssets(assets: IPAsset[]) {
  return assets.filter((asset) => {
    const level = getRiskLevel(asset.riskScore);
    return level === "High" || level === "Critical";
  }).length;
}
