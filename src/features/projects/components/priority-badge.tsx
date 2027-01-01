import { Badge } from "@/components/ui/badge";
import { formatEnumLabel } from "@/shared/api/enums";
import type { ProjectPriority, ProjectStatus } from "@/shared/api/types";
import { cn } from "@/lib/utils";

const PRIORITY_STYLES: Record<ProjectPriority, string> = {
  LOW: "border-border/60 bg-muted/40 text-muted-foreground",
  MEDIUM: "border-blue-500/30 bg-blue-500/10 text-blue-800 dark:text-blue-300",
  HIGH: "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300",
  CRITICAL: "border-rose-500/30 bg-rose-500/10 text-rose-800 dark:text-rose-300",
};

interface PriorityBadgeProps {
  priority: ProjectPriority;
  className?: string;
}

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn("text-[11px] font-medium", PRIORITY_STYLES[priority], className)}
    >
      {formatEnumLabel(priority)}
    </Badge>
  );
}

const STATUS_STYLES: Record<ProjectStatus, string> = {
  IDEA: "border-violet-500/30 bg-violet-500/10 text-violet-800 dark:text-violet-300",
  PLANNING: "border-sky-500/30 bg-sky-500/10 text-sky-800 dark:text-sky-300",
  IN_PROGRESS: "border-accent/40 bg-accent/10 text-accent-foreground",
  ON_HOLD: "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300",
  BLOCKED: "border-rose-500/30 bg-rose-500/10 text-rose-800 dark:text-rose-300",
  COMPLETED: "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300",
  ARCHIVED: "border-border/60 bg-muted/30 text-muted-foreground",
};

interface StatusBadgeProps {
  status: ProjectStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn("text-[11px] font-medium", STATUS_STYLES[status], className)}
    >
      {formatEnumLabel(status)}
    </Badge>
  );
}
