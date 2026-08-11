import { clsx } from "clsx";
import { getRiskLevel } from "@/lib/risk-score";

interface RiskBadgeProps {
  score: number;
  className?: string;
}

export function RiskBadge({ score, className }: RiskBadgeProps) {
  const level = getRiskLevel(score);
  const styles = {
    Critical: "bg-[#f9ece9] text-[#8c2f2f] ring-[#e7c2b8]",
    High: "bg-[#f8eee3] text-[#a85c2c] ring-[#e9d2b4]",
    Medium: "bg-[#f8f0dc] text-[#8f6a2f] ring-[#e9dcba]",
    Low: "bg-[#edf4ea] text-[#43634b] ring-[#cdddcf]",
  } as const;

  return (
    <span className={clsx("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset", styles[level], className)}>
      {level} • {score}/100
    </span>
  );
}
