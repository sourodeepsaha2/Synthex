import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface SectionNoticeProps {
  title: string;
  description: string;
  milestone: string;
  plannedScope: readonly string[];
}

export function SectionNotice({
  title,
  description,
  milestone,
  plannedScope,
}: SectionNoticeProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <Badge variant="outline">{milestone}</Badge>
        </div>
        <p className="max-w-2xl text-sm text-muted-foreground">{description}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Module Not Yet Implemented</CardTitle>
          <CardDescription>
            This route is registered as part of the Synthex application shell.
            Backend integrations and persistent workflows will be wired in{" "}
            {milestone}.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
            {plannedScope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
