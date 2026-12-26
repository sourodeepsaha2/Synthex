import { Badge } from "@/components/ui/badge";
import { ServiceHealthGrid } from "@/components/workspace/service-health-grid";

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

      <ServiceHealthGrid />
    </div>
  );
}
