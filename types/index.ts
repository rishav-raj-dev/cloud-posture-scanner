export type ScanStatus = "PASS" | "FAIL" | "UNKNOWN";

export interface EC2Instance {
  instanceId:     string;
  instanceType:   string;
  region:         string;
  publicIp:       string | null;
  state:          "running" | "stopped" | "terminated";
  securityGroups: string[];
}

export interface S3Bucket {
  name:             string;
  region:           string;
  encryptionStatus: "ENABLED" | "DISABLED";
  accessPolicy:     "PRIVATE" | "PUBLIC";
  createdAt:        string;
}

export interface CISCheck {
  checkId:   string;
  checkName: string;
  resource:  string;
  status:    ScanStatus;
  evidence:  string;
  timestamp: string;
}

export interface ScanRecord {
  scanId:       string;
  triggeredAt:  string;
  triggeredBy?: string;       // optional — backend doesn't send this
  duration:     number;
  totalChecks:  number;
  passed:       number;
  failed:       number;
  ec2Count:     number;
  s3Count:      number;
  status:       "COMPLETED" | "RUNNING" | "FAILED";
}

// Full scan result returned by POST /scan
export interface FullScanResult extends ScanRecord {
  cisResults: CISCheck[];
  instances:  EC2Instance[];
  buckets:    S3Bucket[];
}
