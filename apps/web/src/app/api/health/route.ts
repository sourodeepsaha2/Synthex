import { NextResponse } from "next/server";
import type { HealthResponse } from "@synthex/shared";

const SERVICE_VERSION = "0.1.0";

export function GET(): NextResponse<HealthResponse> {
  const payload: HealthResponse = {
    status: "ok",
    service: "web",
    version: SERVICE_VERSION,
    environment: process.env.NODE_ENV ?? "development",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
  };

  return NextResponse.json(payload, { status: 200 });
}
