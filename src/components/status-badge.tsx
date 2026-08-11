import { clsx } from "clsx";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const styles = {
    Active: "bg-[#edf4ea] text-[#43634b] ring-[#cdddcf]",
    Pending: "bg-[#f0e6d9] text-[#7b5c36] ring-[#e4d0b0]",
    Expired: "bg-[#f9ece9] text-[#8c2f2f] ring-[#e7c2b8]",
    "Under Review": "bg-[#f8f0dc] text-[#8f6a2f] ring-[#e9dcba]",
    Compliant: "bg-[#edf4ea] text-[#43634b] ring-[#cdddcf]",
    "Needs Review": "bg-[#f8f0dc] text-[#8f6a2f] ring-[#e9dcba]",
    "Non-Compliant": "bg-[#f9ece9] text-[#8c2f2f] ring-[#e7c2b8]",
    "Not Applicable": "bg-[#f7efe3] text-[#6f5d4d] ring-[#e3d3b8]",
    Critical: "bg-[#f9ece9] text-[#8c2f2f] ring-[#e7c2b8]",
    High: "bg-[#f8eee3] text-[#a85c2c] ring-[#e9d2b4]",
    Medium: "bg-[#f8f0dc] text-[#8f6a2f] ring-[#e9dcba]",
    Low: "bg-[#edf4ea] text-[#43634b] ring-[#cdddcf]",
  } as const;

  const tone = styles[status as keyof typeof styles] ?? styles["Needs Review"];

  return (
    <span className={clsx("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset", tone, className)}>
      {status}
    </span>
  );
}
