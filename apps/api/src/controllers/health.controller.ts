import type { Request, Response } from "express";
import type { HealthResponse } from "@synthex/shared";
import { env } from "../config/env.js";

const SERVICE_VERSION = "0.1.0";

export function getHealth(_req: Request, res: Response): void {
  const payload: HealthResponse = {
    status: "ok",
    service: "api",
    version: SERVICE_VERSION,
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
  };

  res.status(200).json(payload);
}
