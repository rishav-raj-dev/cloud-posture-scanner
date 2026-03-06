// lib/api.ts
// Single file for all backend communication.
// Change NEXT_PUBLIC_API_URL in .env.local to point to production.

import { EC2Instance, S3Bucket, CISCheck, ScanRecord } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

// ── generic fetch wrapper ──────────────────────────────────────────────────
async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  const json = await res.json();

  if (!json.success) {
    throw new Error(json.message || "API request failed");
  }

  return json.data as T;
}

// ── endpoints ──────────────────────────────────────────────────────────────

export const api = {
  // POST /scan — triggers a full AWS scan, returns complete ScanRecord
  runScan: () =>
    apiFetch<ScanRecord>("/scan", { method: "POST" }),

  // GET /instances — returns EC2 instances (cached 5 min on backend)
  getInstances: () =>
    apiFetch<{ instances: EC2Instance[]; count: number }>("/instances"),

  // GET /buckets — returns S3 buckets (cached 5 min on backend)
  getBuckets: () =>
    apiFetch<{ buckets: S3Bucket[]; count: number }>("/buckets"),

  // GET /cis-results — returns latest CIS check results (cached 5 min)
  getCISResults: () =>
    apiFetch<{ scanId: string | null; results: CISCheck[] }>("/cis-results"),

  // GET /history — returns all past scans summary (cached 2 min)
  getHistory: () =>
    apiFetch<{ scans: ScanRecord[]; count: number }>("/history"),

  // GET /health — server health check
  getHealth: () =>
    apiFetch<{ status: string; uptime: number; region: string }>("/health"),
};
