export type ServiceName = "web" | "api" | "agent";

export type HealthStatus = "ok" | "degraded" | "error";

export interface HealthResponse {
  status: HealthStatus;
  service: ServiceName;
  version: string;
  environment: string;
  timestamp: string;
  uptimeSeconds: number;
}
