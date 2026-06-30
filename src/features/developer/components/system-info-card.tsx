import { Badge } from "@/components/ui/badge";
import { DeveloperCard } from "@/features/developer/components/developer-card";
import { Info } from "lucide-react";

const APP_INFO = {
  name: "CopelandOS UI",
  version: "0.1.0",
  framework: "Next.js 15",
  runtime: "React 19",
  environment: process.env.NODE_ENV ?? "development",
};

export function SystemInfoCard() {
  return (
    <DeveloperCard
      title="Application Info"
      description="Current frontend build and runtime details."
      icon={Info}
    >
      <dl className="grid gap-3 text-sm sm:grid-cols-2">
        <div className="rounded-lg border border-border/50 bg-muted/20 px-3 py-2">
          <dt className="text-xs text-muted-foreground uppercase">Application</dt>
          <dd className="mt-0.5 font-medium">{APP_INFO.name}</dd>
        </div>
        <div className="rounded-lg border border-border/50 bg-muted/20 px-3 py-2">
          <dt className="text-xs text-muted-foreground uppercase">Version</dt>
          <dd className="mt-0.5 font-medium">{APP_INFO.version}</dd>
        </div>
        <div className="rounded-lg border border-border/50 bg-muted/20 px-3 py-2">
          <dt className="text-xs text-muted-foreground uppercase">Framework</dt>
          <dd className="mt-0.5 font-medium">{APP_INFO.framework}</dd>
        </div>
        <div className="rounded-lg border border-border/50 bg-muted/20 px-3 py-2">
          <dt className="text-xs text-muted-foreground uppercase">Environment</dt>
          <dd className="mt-0.5">
            <Badge variant="secondary" className="capitalize">
              {APP_INFO.environment}
            </Badge>
          </dd>
        </div>
      </dl>
    </DeveloperCard>
  );
}
