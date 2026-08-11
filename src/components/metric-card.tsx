import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { clsx } from "clsx";

interface MetricCardProps {
  title: string;
  value: string;
  description: string;
  trend?: string;
  accent?: "navy" | "critical" | "high" | "medium" | "low";
}

export function MetricCard({
  title,
  value,
  description,
  trend,
  accent = "navy",
}: MetricCardProps) {
  const tones = {
    navy: "border-[#6e4f35] bg-[linear-gradient(135deg,#fff9ef_0%,#f3e1c2_100%)] text-[#2f241d]",
    critical: "border-[#9a4a3a] bg-[linear-gradient(135deg,#fff3ee_0%,#f1d3cb_100%)] text-[#8c2f2f]",
    high: "border-[#b16d3b] bg-[linear-gradient(135deg,#fff8ef_0%,#f3ddc2_100%)] text-[#a85c2c]",
    medium: "border-[#b19046] bg-[linear-gradient(135deg,#fdf8eb_0%,#efe1b8_100%)] text-[#8f6a2f]",
    low: "border-[#5c7a5f] bg-[linear-gradient(135deg,#f3f8f2_0%,#dcead8_100%)] text-[#43634b]",
  } as const;

  return (
    <div className={clsx("rounded-[24px] border p-5 shadow-[0_16px_40px_rgba(47,36,29,0.12)]", tones[accent])}>
      <div className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8a6b4b]">{title}</div>
      <div className="mt-3 text-3xl font-semibold tracking-tight text-[#2f241d]">{value}</div>
      <div className="mt-2 flex items-center gap-2 text-sm text-[#6f5d4d]">
        {trend ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-2 py-1 text-xs font-medium text-[#4e3422]">
            {trend.startsWith("+") ? (
              <ArrowUpRight className="h-3.5 w-3.5" />
            ) : (
              <ArrowDownRight className="h-3.5 w-3.5" />
            )}
            {trend}
          </span>
        ) : null}
        <span>{description}</span>
      </div>
    </div>
  );
}
