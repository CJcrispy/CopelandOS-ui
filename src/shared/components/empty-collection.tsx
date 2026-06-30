import { type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { AnimatedButton } from "@/shared/components/animated-button";

interface EmptyCollectionProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyCollection({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyCollectionProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/70 bg-muted/15 px-6 py-20 text-center",
        className,
      )}
    >
      <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-muted">
        <Icon className="size-6 text-muted-foreground" aria-hidden />
      </div>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-muted-foreground text-pretty">{description}</p>
      {actionLabel && onAction ? (
        <AnimatedButton className="mt-6" onClick={onAction}>
          {actionLabel}
        </AnimatedButton>
      ) : null}
    </div>
  );
}
