export const API_VERSION = "v1" as const;

export type {
  AgentCapabilities,
  AgentStatusResponse,
  HealthResponse,
  HealthStatus,
  ServiceName,
} from "./health.js";
export type { ApiErrorResponse } from "./errors.js";
