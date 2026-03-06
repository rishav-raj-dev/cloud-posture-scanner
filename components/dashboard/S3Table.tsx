import type { S3Bucket } from "@/types";
import { StatusBadge } from "./StatusBadge";
import { Database } from "lucide-react";

interface S3TableProps {
  buckets: S3Bucket[];
}

export function S3Table({ buckets }: S3TableProps) {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="px-5 py-4 border-b border-border flex items-center gap-2">
        <Database className="w-4 h-4 text-primary" />
        <h2 className="text-sm font-semibold text-foreground">S3 Buckets</h2>
        <span className="ml-auto text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded-md">
          {buckets.length} total
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              {["Bucket Name", "Region", "Encryption", "Access Policy", "Created"].map((h) => (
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
            {buckets.map((bucket, i) => (
              <tr
                key={bucket.name}
                className={`border-b border-border/50 hover:bg-muted/30 transition-colors ${
                  i % 2 === 0 ? "" : "bg-muted/10"
                }`}
              >
                <td className="px-4 py-3 font-mono text-xs text-primary">
                  {bucket.name}
                </td>
                <td className="px-4 py-3 text-xs text-foreground">{bucket.region}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={bucket.encryptionStatus} />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={bucket.accessPolicy} />
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground">
                  {new Date(bucket.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
