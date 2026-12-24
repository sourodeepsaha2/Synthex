import { Server, Cpu, Globe } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const SERVICES = [
  {
    name: "Web Application",
    path: "apps/web",
    stack: "Next.js · TypeScript · Tailwind CSS · shadcn/ui",
    endpoint: "/api/health",
    icon: Globe,
    description:
      "Frontend control plane for repository views, task plans, diff review, and human-in-the-loop PR approval.",
  },
  {
    name: "Backend API",
    path: "apps/api",
    stack: "Node.js · Express · TypeScript",
    endpoint: `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}/health`,
    icon: Server,
    description:
      "Core application API managing projects, task queues, persistence, and GitHub App integration.",
  },
  {
    name: "AI Agent Service",
    path: "services/agent",
    stack: "Python · FastAPI",
    endpoint: `${process.env.NEXT_PUBLIC_AGENT_URL ?? "http://localhost:8000"}/health`,
    icon: Cpu,
    description:
      "Isolated Python execution and reasoning service for repository indexing, planning, editing, and verification.",
  },
] as const;

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-16">
      <header className="mb-10 space-y-4">
        <div className="flex items-center gap-3">
          <Badge variant="secondary">Phase 0 · Foundation</Badge>
          <span className="text-xs text-muted-foreground">v0.1.0</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Synthex
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground">
          Autonomous AI software engineering agent monorepo. This foundation
          establishes the frontend, backend API, and Python agent service
          boundaries with strict typing, linting, and health checks.
        </p>
      </header>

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
                <div className="rounded-md bg-muted px-3 py-2 font-mono text-xs text-foreground">
                  GET {service.endpoint}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>
    </main>
  );
}
