import type { ScanStatus } from "@/types";

interface StatusBadgeProps {
  status: ScanStatus | "ENABLED" | "DISABLED" | "PUBLIC" | "PRIVATE" | "running" | "stopped" | "terminated" | "COMPLETED" | "RUNNING" | "FAILED";
}

const styles: Record<string, string> = {
  PASS: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  FAIL: "bg-red-500/10 text-red-500 border-red-500/20",
  UNKNOWN: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
  ENABLED: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  DISABLED: "bg-red-500/10 text-red-500 border-red-500/20",
  PUBLIC: "bg-red-500/10 text-red-500 border-red-500/20",
  PRIVATE: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  running: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  stopped: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  terminated: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
  COMPLETED: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  RUNNING: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  FAILED: "bg-red-500/10 text-red-500 border-red-500/20",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold border font-mono ${
        styles[status] ?? styles.UNKNOWN
      }`}
    >
      {status}
    </span>
  );
}
