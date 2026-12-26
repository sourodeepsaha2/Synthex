"use client";

import { useCallback, useEffect, useState } from "react";
import { Cpu, Globe, RefreshCw, Server } from "lucide-react";
import type { AgentStatusResponse, HealthResponse } from "@synthex/shared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
const AGENT_BASE = process.env.NEXT_PUBLIC_AGENT_URL ?? "http://localhost:8000";
const PROBE_TIMEOUT_MS = 4000;

interface ServiceDefinition {
  id: "web" | "api" | "agent";
  name: string;
  path: string;
  stack: string;
  probeUrl: string;
  endpoints: readonly string[];
  description: string;
}

const SERVICES: readonly ServiceDefinition[] = [
  {
    id: "web",
    name: "Web Application",
    path: "apps/web",
    stack: "Next.js · TypeScript · Tailwind CSS · shadcn/ui",
    probeUrl: "/api/health",
    endpoints: ["GET /api/health"],
    description:
      "Frontend control plane providing the workspace shell for repositories, task planning, activity traces, diff inspection, and PR approval.",
  },
  {
    id: "api",
    name: "Backend API",
    path: "apps/api",
    stack: "Node.js · Express · TypeScript",
    probeUrl: `${API_BASE}/api/health`,
    endpoints: [`GET ${API_BASE}/api/health`, `GET ${API_BASE}/api/v1/health`],
    description:
      "Application gateway responsible for request validation, persistence, job queuing, and future GitHub App orchestration.",
  },
  {
    id: "agent",
    name: "AI Agent Service",
    path: "services/agent",
    stack: "Python · FastAPI · Pydantic",
    probeUrl: `${AGENT_BASE}/api/v1/status`,
    endpoints: [`GET ${AGENT_BASE}/health`, `GET ${AGENT_BASE}/api/v1/status`],
    description:
      "Independent Python reasoning and execution service for repository analysis, code edits, test execution, and failure debugging.",
  },
] as const;

type ProbeState =
  | { kind: "checking" }
  | { kind: "healthy"; payload: HealthResponse | AgentStatusResponse }
  | { kind: "unreachable"; reason: string };

const ICONS = {
  web: Globe,
  api: Server,
  agent: Cpu,
} as const;

async function probeEndpoint(url: string): Promise<ProbeState> {
  const controller = new AbortController();
  const timer = setTimeout(() => {
    controller.abort();
  }, PROBE_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      return { kind: "unreachable", reason: `HTTP ${String(response.status)}` };
    }

    const payload = (await response.json()) as
      HealthResponse | AgentStatusResponse;
    return { kind: "healthy", payload };
  } catch (err) {
    const reason =
      err instanceof Error && err.name === "AbortError"
        ? "Timed out"
        : "Not reachable";
    return { kind: "unreachable", reason };
  } finally {
    clearTimeout(timer);
  }
}

export function ServiceHealthGrid() {
  const [results, setResults] = useState<
    Record<ServiceDefinition["id"], ProbeState>
  >({
    web: { kind: "checking" },
    api: { kind: "checking" },
    agent: { kind: "checking" },
  });
  const [isChecking, setIsChecking] = useState(false);

  const runProbes = useCallback(async () => {
    setIsChecking(true);
    setResults({
      web: { kind: "checking" },
      api: { kind: "checking" },
      agent: { kind: "checking" },
    });

    const settled = await Promise.all(
      SERVICES.map(
        async (service) =>
          [service.id, await probeEndpoint(service.probeUrl)] as const,
      ),
    );

    const nextState: Record<ServiceDefinition["id"], ProbeState> = {
      web: { kind: "checking" },
      api: { kind: "checking" },
      agent: { kind: "checking" },
    };
    for (const [id, state] of settled) {
      nextState[id] = state;
    }

    setResults(nextState);
    setIsChecking(false);
  }, []);

  useEffect(() => {
    void runProbes();
  }, [runProbes]);

  return (
    <section aria-label="Service Architecture" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          Live health probes run directly from your browser against configured
          local service URLs.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            void runProbes();
          }}
          disabled={isChecking}
        >
          <RefreshCw
            className={`mr-2 h-3.5 w-3.5 ${isChecking ? "animate-spin" : ""}`}
          />
          {isChecking ? "Checking..." : "Re-check health"}
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {SERVICES.map((service) => {
          const Icon = ICONS[service.id];
          const probe = results[service.id];

          return (
            <Card key={service.id} className="flex flex-col justify-between">
              <CardHeader>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                  <div className="flex items-center gap-1.5">
                    {probe.kind === "healthy" ? (
                      <Badge variant="default">Healthy</Badge>
                    ) : probe.kind === "checking" ? (
                      <Badge variant="secondary">Checking</Badge>
                    ) : (
                      <Badge variant="outline">{probe.reason}</Badge>
                    )}
                    <Badge variant="outline">{service.path}</Badge>
                  </div>
                </div>
                <CardTitle>{service.name}</CardTitle>
                <CardDescription>{service.stack}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {service.description}
                </p>

                {probe.kind === "healthy" ? (
                  <dl className="grid grid-cols-2 gap-2 rounded-md border border-border px-3 py-2 text-xs">
                    <div>
                      <dt className="text-muted-foreground">Version</dt>
                      <dd className="font-mono font-medium">
                        {probe.payload.version}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Uptime</dt>
                      <dd className="font-mono font-medium">
                        {probe.payload.uptimeSeconds}s
                      </dd>
                    </div>
                  </dl>
                ) : null}

                <div className="space-y-1.5">
                  {service.endpoints.map((endpoint) => (
                    <div
                      key={endpoint}
                      className="overflow-x-auto rounded-md bg-muted px-3 py-2 font-mono text-xs text-foreground"
                    >
                      {endpoint}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
