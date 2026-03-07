"use client";

import { useState, useEffect, useCallback } from "react";
import { StatCard }  from "@/components/dashboard/StatCard";
import { EC2Table }  from "@/components/dashboard/EC2Table";
import { S3Table }   from "@/components/dashboard/S3Table";
import { CISTable }  from "@/components/dashboard/CISTable";
import { api }       from "@/lib/api";
import { EC2Instance, S3Bucket, CISCheck } from "@/types";
import {
  Monitor, Database, ShieldCheck, ShieldAlert, RefreshCw, Wifi, WifiOff,
} from "lucide-react";

interface DashboardData {
  instances:   EC2Instance[];
  buckets:     S3Bucket[];
  cisResults:  CISCheck[];
  lastScanned: string | null;
}

type LoadState = "idle" | "loading" | "scanning" | "error";

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData>({
    instances: [], buckets: [], cisResults: [], lastScanned: null,
  });
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [error, setError] = useState<string | null>(null);
  const [backendOk, setBackendOk] = useState<boolean | null>(null);

  const loadDashboard = useCallback(async () => {
    try {
      setLoadState("loading");
      setError(null);
      const [instancesRes, bucketsRes, cisRes] = await Promise.all([
        api.getInstances(),
        api.getBuckets(),
        api.getCISResults(),
      ]);
      setData({
        instances:   instancesRes.instances,
        buckets:     bucketsRes.buckets,
        cisResults:  cisRes.results,
        lastScanned: cisRes.scanId ? new Date().toLocaleString() : null,
      });
      setBackendOk(true);
      setLoadState("idle");
    } catch (err: any) {
      setError(err.message || "Failed to load dashboard data");
      setBackendOk(false);
      setLoadState("error");
    }
  }, []);

  const handleScan = async () => {
    try {
      setLoadState("scanning");
      setError(null);
      const result:any = await api.runScan();
      setData({
        instances:   result.instances,
        buckets:     result.buckets,
        cisResults:  result.cisResults,
        lastScanned: new Date(result.triggeredAt).toLocaleString(),
      });
      setLoadState("idle");
    } catch (err: any) {
      setError(err.message || "Scan failed");
      setLoadState("error");
    }
  };

  useEffect(() => { loadDashboard(); }, [loadDashboard]);

  const passed = data.cisResults.filter(c => c.status === "PASS").length;
  const failed = data.cisResults.filter(c => c.status === "FAIL").length;
  const publicBuckets = data.buckets.filter(b => b.accessPolicy === "PUBLIC").length;
  const runningEC2 = data.instances.filter(i => i.state === "running").length;
  const isScanning = loadState === "scanning";
  const isLoading = loadState === "loading";

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-foreground tracking-tight">
              Security Dashboard
            </h1>
            {backendOk === true  && <Wifi    className="w-4 h-4 text-emerald-500" />}
            {backendOk === false && <WifiOff className="w-4 h-4 text-red-500" />}
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">
            {isLoading
              ? "Loading data..."
              : data.lastScanned
                ? <>Last scanned: <span className="font-mono">{data.lastScanned}</span></>
                : "No scan data yet — run your first scan"}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadDashboard}
            disabled={isLoading || isScanning}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:bg-muted/30 disabled:opacity-40 transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <button
            onClick={handleScan}
            disabled={isScanning || isLoading}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:opacity-60 transition-all"
          >
            <RefreshCw className={`w-4 h-4 ${isScanning ? "animate-spin" : ""}`} />
            {isScanning ? "Scanning AWS..." : "Run Scan"}
          </button>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400 flex items-center justify-between">
          <span>⚠ {error}</span>
          <button onClick={loadDashboard} className="text-xs underline hover:no-underline ml-4">
            Retry
          </button>
        </div>
      )}

      {/* Scanning Banner */}
      {isScanning && (
        <div className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-4 py-3 text-sm text-blue-400 flex items-center gap-3">
          <RefreshCw className="w-4 h-4 animate-spin flex-shrink-0" />
          <span>Scanning your AWS account — querying EC2, S3, IAM, and CloudTrail...</span>
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="EC2 Instances"
          value={isLoading ? "—" : data.instances.length}
          subtitle={isLoading ? "loading..." : `${runningEC2} running`}
          icon={Monitor}
        />
        <StatCard
          title="S3 Buckets"
          value={isLoading ? "—" : data.buckets.length}
          subtitle={isLoading ? "loading..." : `${publicBuckets} public`}
          icon={Database}
          variant={publicBuckets > 0 ? "warning" : "success"}
        />
        <StatCard
          title="Checks Passed"
          value={isLoading ? "—" : passed}
          subtitle={isLoading ? "loading..." : `of ${data.cisResults.length} total`}
          icon={ShieldCheck}
          variant="success"
        />
        <StatCard
          title="Checks Failed"
          value={isLoading ? "—" : failed}
          subtitle="immediate attention"
          icon={ShieldAlert}
          variant={failed > 0 ? "danger" : "success"}
        />
      </div>

      {/* Tables */}
      {isLoading ? (
        <div className="space-y-4 animate-pulse">
          {[1, 2, 3].map(i => (
            <div key={i} className="rounded-xl border border-border bg-card h-40" />
          ))}
        </div>
      ) : (
        <>
          <EC2Table instances={data.instances} />
          <S3Table  buckets={data.buckets} />
          <CISTable checks={data.cisResults} />
        </>
      )}
    </div>
  );
}
