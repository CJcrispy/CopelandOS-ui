import { cn } from "@/lib/utils";

interface ProgressIndicatorProps {
  value: number;
  className?: string;
  showLabel?: boolean;
}

export function ProgressIndicator({
  value,
  className,
  showLabel = true,
}: ProgressIndicatorProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className={cn("space-y-1", className)}>
      {showLabel ? (
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span>Progress</span>
          <span>{clamped}%</span>
        </div>
      ) : null}
      <div className="h-1.5 overflow-hidden rounded-full bg-muted/60">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
