import { type LucideIcon } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DeveloperCardProps {
  title: string;
  description?: string;
  icon: LucideIcon;
  children?: React.ReactNode;
  className?: string;
  variant?: "default" | "primary";
  action?: React.ReactNode;
}

export function DeveloperCard({
  title,
  description,
  icon: Icon,
  children,
  className,
  variant = "default",
  action,
}: DeveloperCardProps) {
  return (
    <Card
      className={cn(
        "border-border/60 shadow-sm",
        variant === "primary" && "border-primary/30 bg-primary/5",
        className,
      )}
    >
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 pb-3">
        <div className="flex items-start gap-3">
          <div
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-xl",
              variant === "primary"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground",
            )}
          >
            <Icon className="size-5" />
          </div>
          <div className="space-y-1">
            <CardTitle className="text-base font-semibold tracking-tight">{title}</CardTitle>
            {description ? (
              <CardDescription className="text-pretty">{description}</CardDescription>
            ) : null}
          </div>
        </div>
        {action}
      </CardHeader>
      {children ? <CardContent className="pt-0">{children}</CardContent> : null}
    </Card>
  );
}
