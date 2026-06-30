import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

interface CollectionCardSkeletonProps {
  aspect?: "portrait" | "landscape";
  className?: string;
}

export function CollectionCardSkeleton({
  aspect = "portrait",
  className,
}: CollectionCardSkeletonProps) {
  const aspectClass =
    aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border/60 bg-card",
        className,
      )}
      aria-hidden
    >
      <Skeleton className={cn("w-full rounded-none", aspectClass)} />
      <div className="space-y-2 p-4">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  );
}
