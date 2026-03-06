import type { EC2Instance } from "@/types";
import { StatusBadge } from "./StatusBadge";
import { Monitor } from "lucide-react";

interface EC2TableProps {
  instances: EC2Instance[];
}

export function EC2Table({ instances }: EC2TableProps) {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="px-5 py-4 border-b border-border flex items-center gap-2">
        <Monitor className="w-4 h-4 text-primary" />
        <h2 className="text-sm font-semibold text-foreground">EC2 Instances</h2>
        <span className="ml-auto text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded-md">
          {instances.length} total
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              {["Instance ID", "Type", "Region", "Public IP", "State", "Security Groups"].map((h) => (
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
            {instances.map((inst, i) => (
              <tr
                key={inst.instanceId}
                className={`border-b border-border/50 hover:bg-muted/30 transition-colors ${
                  i % 2 === 0 ? "" : "bg-muted/10"
                }`}
              >
                <td className="px-4 py-3 font-mono text-xs text-primary">
                  {inst.instanceId}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-foreground">
                  {inst.instanceType}
                </td>
                <td className="px-4 py-3 text-xs text-foreground">{inst.region}</td>
                <td className="px-4 py-3 font-mono text-xs text-foreground">
                  {inst.publicIp ?? (
                    <span className="text-muted-foreground">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={inst.state} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {inst.securityGroups.map((sg) => (
                      <span
                        key={sg}
                        className="text-[10px] font-mono bg-muted text-muted-foreground px-1.5 py-0.5 rounded"
                      >
                        {sg}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
