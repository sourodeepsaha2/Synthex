import { Cpu, Globe, Server } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
const AGENT_BASE = process.env.NEXT_PUBLIC_AGENT_URL ?? "http://localhost:8000";

const SERVICES = [
  {
    name: "Web Application",
    path: "apps/web",
    stack: "Next.js · TypeScript · Tailwind CSS · shadcn/ui",
    endpoints: ["GET /api/health"],
    icon: Globe,
    description:
      "Frontend control plane providing the workspace shell for repositories, task planning, activity traces, diff inspection, and PR approval.",
  },
  {
    name: "Backend API",
    path: "apps/api",
    stack: "Node.js · Express · TypeScript",
    endpoints: [`GET ${API_BASE}/api/health`, `GET ${API_BASE}/api/v1/health`],
    icon: Server,
    description:
      "Application gateway responsible for request validation, persistence, job queuing, and future GitHub App orchestration.",
  },
  {
    name: "AI Agent Service",
    path: "services/agent",
    stack: "Python · FastAPI · Pydantic",
    endpoints: [`GET ${AGENT_BASE}/health`, `GET ${AGENT_BASE}/api/v1/status`],
    icon: Cpu,
    description:
      "Independent Python reasoning and execution service for repository analysis, code edits, test execution, and failure debugging.",
  },
] as const;

export default function OverviewPage() {
  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Workspace Overview
          </h1>
          <Badge variant="outline">v0.1.0</Badge>
        </div>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Synthex engineering foundation. The three core services below run
          independently with typed configuration, centralized error handling,
          and health verification endpoints.
        </p>
      </section>

      <section
        aria-label="Service Architecture"
        className="grid gap-6 md:grid-cols-3"
      >
        {SERVICES.map((service) => {
          const Icon = service.icon;
          return (
            <Card key={service.name} className="flex flex-col justify-between">
              <CardHeader>
                <div className="mb-2 flex items-center justify-between">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                  <Badge variant="outline">{service.path}</Badge>
                </div>
                <CardTitle>{service.name}</CardTitle>
                <CardDescription>{service.stack}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {service.description}
                </p>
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
      </section>
    </div>
  );
}
