"use client";

import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { RiskLevel } from "@/types";

interface RiskChartProps {
  data: Array<{ name: RiskLevel; value: number; color: string }>;
  activeLevel?: RiskLevel | null;
  onSelectLevel?: (level: RiskLevel | null) => void;
}

export function RiskChart({ data, activeLevel, onSelectLevel }: RiskChartProps) {
  return (
    <div className="rounded-[28px] border border-[#e3d3b8] bg-[#fffaf2] p-6 shadow-[0_18px_50px_rgba(47,36,29,0.06)]">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[#2f241d]">Risk distribution</h3>
          <p className="text-sm text-[#6f5d4d]">Click a segment to filter the portfolio view by severity.</p>
        </div>
      </div>
      <div className="mt-6 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={70}
              outerRadius={110}
              paddingAngle={2}
              onClick={(_, index) => onSelectLevel?.(data[index].name)}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        {data.map((entry) => (
          <button
            key={entry.name}
            type="button"
            onClick={() => onSelectLevel?.(activeLevel === entry.name ? null : entry.name)}
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm ${activeLevel === entry.name ? "border-[#4e3422] bg-[#4e3422] text-white" : "border-[#e3d3b8] bg-[#f7efe3] text-[#6f5d4d]"}`}
          >
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: entry.color }} />
            <span>{entry.name}</span>
            <span className="font-semibold">{entry.value}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
