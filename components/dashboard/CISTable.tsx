import type { CISCheck } from "@/types";
import { StatusBadge } from "./StatusBadge";
import { ShieldCheck } from "lucide-react";

interface CISTableProps {
  checks: CISCheck[];
}

export function CISTable({ checks }: CISTableProps) {
  const passed = checks.filter((c) => c.status === "PASS").length;
  const failed = checks.filter((c) => c.status === "FAIL").length;

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="px-5 py-4 border-b border-border flex items-center gap-2 flex-wrap">
        <ShieldCheck className="w-4 h-4 text-primary" />
        <h2 className="text-sm font-semibold text-foreground">CIS Benchmark Results</h2>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs font-mono bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-2 py-0.5 rounded-md">
            {passed} PASS
          </span>
          <span className="text-xs font-mono bg-red-500/10 text-red-500 border border-red-500/20 px-2 py-0.5 rounded-md">
            {failed} FAIL
          </span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              {["Check ID", "Check Name", "Resource", "Status", "Evidence", "Time"].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {checks.map((check, i) => (
              <tr
                key={`${check.checkId}-${i}`}
                className={`border-b border-border/50 hover:bg-muted/30 transition-colors ${
                  i % 2 === 0 ? "" : "bg-muted/10"
                }`}
              >
                <td className="px-4 py-3 font-mono text-xs text-primary whitespace-nowrap">
                  {check.checkId}
                </td>
                <td className="px-4 py-3 text-xs text-foreground max-w-[200px]">
                  {check.checkName}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-foreground max-w-[160px] truncate">
                  {check.resource}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <StatusBadge status={check.status} />
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground max-w-[220px]">
                  {check.evidence}
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                  {new Date(check.timestamp).toLocaleTimeString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
