"use client";

import { useState } from "react";
import {
  Activity,
  BookOpen,
  Database,
  HardDrive,
  Key,
  ListOrdered,
  Plug,
  ScrollText,
  Server,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { DeveloperCard } from "@/features/developer/components/developer-card";
import { DeveloperToolbar } from "@/features/developer/components/developer-toolbar";
import { FutureDeveloperCard } from "@/features/developer/components/future-developer-card";
import { SwaggerContainer } from "@/features/developer/components/swagger-container";
import { SystemInfoCard } from "@/features/developer/components/system-info-card";
import { FUTURE_DEVELOPER_FEATURES } from "@/features/developer/constants";
import { PageHeader } from "@/shared/components/page-header";

const FUTURE_ICONS = {
  "Health Checks": Activity,
  Logs: ScrollText,
  Backups: HardDrive,
  "API Keys": Key,
  "Database Explorer": Database,
  "Queue Monitor": ListOrdered,
} as const;

export function DeveloperDashboard() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setRefreshKey((key) => key + 1);
    window.setTimeout(() => setIsRefreshing(false), 400);
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Developer"
        description="Internal administration portal for CopelandOS owners."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <DeveloperCard
          title="API Documentation"
          description="Interactive OpenAPI reference for the CopelandOS backend."
          icon={BookOpen}
          variant="primary"
          action={<Badge>Primary</Badge>}
        >
          <p className="text-sm text-muted-foreground">
            Loaded from <code className="text-foreground">/openapi.json</code>
          </p>
        </DeveloperCard>

        <DeveloperCard
          title="System Status"
          description="Service health and uptime monitoring."
          icon={Activity}
        >
          <Badge variant="outline">Coming Soon</Badge>
        </DeveloperCard>

        <DeveloperCard
          title="Database"
          description="Connection status and schema overview."
          icon={Database}
        >
          <Badge variant="outline">Coming Soon</Badge>
        </DeveloperCard>

        <DeveloperCard
          title="Future Integrations"
          description="Third-party services and webhooks."
          icon={Plug}
        >
          <Badge variant="outline">Coming Soon</Badge>
        </DeveloperCard>
      </div>

      <SystemInfoCard />

      <section className="space-y-6 rounded-2xl border border-border/60 bg-card/50 p-4 shadow-sm sm:p-6">
        <DeveloperToolbar onRefresh={handleRefresh} isRefreshing={isRefreshing} />
        <SwaggerContainer refreshKey={refreshKey} />
      </section>

      <div>
        <h3 className="mb-4 text-lg font-semibold tracking-tight">Roadmap</h3>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {FUTURE_DEVELOPER_FEATURES.map((feature) => {
            const Icon = FUTURE_ICONS[feature.title as keyof typeof FUTURE_ICONS] ?? Server;
            return (
              <FutureDeveloperCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
                icon={Icon}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
