import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { getApiErrorMessage } from "@/shared/api/errors";
import { cn } from "@/lib/utils";

interface TileProps {
  label: string;
  /** Adds an arrow link in the corner. */
  href?: string;
  hrefLabel?: string;
  isLoading?: boolean;
  error?: unknown;
  /** Shown instead of the children when set. */
  emptyText?: string | false;
  className?: string;
  children: React.ReactNode;
}

export function Tile({
  label,
  href,
  hrefLabel,
  isLoading,
  error,
  emptyText,
  className,
  children,
}: TileProps) {
  return (
    <section
      className={cn(
        "border-border bg-card text-card-foreground flex min-w-0 flex-col rounded-3xl border p-5",
        className,
      )}
    >
      <div className="mb-4 flex min-h-6 items-center justify-between gap-2">
        <h2 className="eyebrow text-muted-foreground">{label}</h2>
        {href ? (
          <Link
            href={href}
            aria-label={hrefLabel ?? `Open ${label}`}
            className="text-muted-foreground hover:text-foreground focus-visible:ring-ring -m-2 rounded-full p-2 outline-none focus-visible:ring-2"
          >
            <ArrowRight className="size-4" />
          </Link>
        ) : null}
      </div>

      {isLoading ? (
        <div className="flex flex-1 items-center justify-center py-8">
          <LoadingSpinner />
        </div>
      ) : error ? (
        <p className="text-destructive text-sm">{getApiErrorMessage(error)}</p>
      ) : emptyText ? (
        <p className="text-muted-foreground text-sm">{emptyText}</p>
      ) : (
        children
      )}
    </section>
  );
}
