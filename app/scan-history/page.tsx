"use client";

import { useState, useEffect, useCallback } from "react";
import { api }          from "@/lib/api";
import { ScanRecord }   from "@/types";
import { StatusBadge }  from "@/components/dashboard/StatusBadge";
import { History, Clock, CheckCircle, XCircle, Layers, RefreshCw } from "lucide-react";

export default function ScanHistoryPage() {
  const [scans, setScans]       = useState<ScanRecord[]>([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState<string | null>(null);

  const loadHistory = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.getHistory();
      setScans(res.scans);
    } catch (err: any) {
      setError(err.message || "Failed to load scan history");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadHistory(); }, [loadHistory]);

  const completed = scans.filter(s => s.status === "COMPLETED").length;
  const failed    = scans.filter(s => s.status === "FAILED").length;

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground tracking-tight">Scan History</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            All previous cloud posture scans and their results
          </p>
        </div>
        <button
          onClick={loadHistory}
          disabled={loading}
          className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:bg-muted/30 disabled:opacity-40 transition-all"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400 flex items-center justify-between">
          <span>⚠ {error}</span>
          <button onClick={loadHistory} className="text-xs underline hover:no-underline ml-4">Retry</button>
        </div>
      )}

      {/* Summary row */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-border bg-card p-4 text-center">
          <p className="text-2xl font-bold font-mono text-foreground">
            {loading ? "—" : scans.length}
          </p>
          <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Total Scans</p>
        </div>
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-center">
          <p className="text-2xl font-bold font-mono text-emerald-500">
            {loading ? "—" : completed}
          </p>
          <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Completed</p>
        </div>
        <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-center">
          <p className="text-2xl font-bold font-mono text-red-500">
            {loading ? "—" : failed}
          </p>
          <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Failed</p>
        </div>
      </div>

      {/* History list */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center gap-2">
          <History className="w-4 h-4 text-primary" />
          <h2 className="text-sm font-semibold text-foreground">All Scans</h2>
        </div>

        {loading ? (
          <div className="divide-y divide-border/50 animate-pulse">
            {[1, 2, 3].map(i => (
              <div key={i} className="px-5 py-4 h-16 bg-muted/10" />
            ))}
          </div>
        ) : scans.length === 0 ? (
          <div className="px-5 py-12 text-center text-sm text-muted-foreground">
            No scans yet. Go to the dashboard and run your first scan.
          </div>
        ) : (
          <div className="divide-y divide-border/50">
            {scans.map((scan) => {
              const passRate = scan.totalChecks > 0
                ? Math.round((scan.passed / scan.totalChecks) * 100)
                : 0;
              return (
                <div key={scan.scanId} className="px-5 py-4 hover:bg-muted/20 transition-colors">
                  <div className="flex items-start justify-between flex-wrap gap-3">

                    {/* Left */}
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5">
                        {scan.status === "COMPLETED" ? (
                          <CheckCircle className="w-4 h-4 text-emerald-500" />
                        ) : scan.status === "FAILED" ? (
                          <XCircle className="w-4 h-4 text-red-500" />
                        ) : (
                          <Layers className="w-4 h-4 text-blue-400" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-semibold text-foreground font-mono">
                            {scan.scanId}
                          </span>
                          <StatusBadge status={scan.status} />
                        </div>
                        <div className="flex items-center gap-4 mt-1.5 flex-wrap">
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {new Date(scan.triggeredAt).toLocaleString()}
                          </span>
                          {scan.duration > 0 && (
                            <span className="text-xs text-muted-foreground">
                              took <span className="font-mono text-foreground">{scan.duration}s</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right */}
                    {scan.status === "COMPLETED" && (
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">Resources</p>
                          <p className="text-sm font-mono font-semibold text-foreground">
                            {scan.ec2Count} EC2 · {scan.s3Count} S3
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">CIS Checks</p>
                          <p className="text-sm font-mono font-semibold">
                            <span className="text-emerald-500">{scan.passed} pass</span>
                            {" · "}
                            <span className="text-red-500">{scan.failed} fail</span>
                          </p>
                        </div>
                        <div className="w-20">
                          <p className="text-xs text-muted-foreground mb-1 text-right">{passRate}%</p>
                          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                passRate === 100
                                  ? "bg-emerald-500"
                                  : passRate >= 60
                                  ? "bg-amber-500"
                                  : "bg-red-500"
                              }`}
                              style={{ width: `${passRate}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
