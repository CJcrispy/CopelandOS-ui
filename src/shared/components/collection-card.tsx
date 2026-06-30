"use client";

import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { HoverOverlay } from "@/shared/components/hover-overlay";
import { MotionCard } from "@/shared/components/motion";
import type { CollectionItem } from "@/shared/types";

interface CollectionCardProps {
  item: CollectionItem;
  href: string;
  aspect?: "portrait" | "landscape";
  className?: string;
  priority?: boolean;
}

export function CollectionCard({
  item,
  href,
  aspect = "portrait",
  className,
  priority = false,
}: CollectionCardProps) {
  const aspectClass =
    aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]";

  return (
    <MotionCard>
      <Link
        href={href}
        className={cn(
          "group relative block overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm outline-none card-lift",
          "hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:card-glow",
          "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "motion-reduce:hover:translate-y-0",
          className,
        )}
        aria-label={`View ${item.title}`}
      >
        <div className={cn("relative w-full overflow-hidden bg-muted", aspectClass)}>
          {item.imageUrl ? (
            <Image
              src={item.imageUrl}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transform-none"
              priority={priority}
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-muted to-muted/40 p-6 text-center">
              <span className="text-sm font-medium text-muted-foreground">{item.title}</span>
            </div>
          )}
          <HoverOverlay />
          {item.badge ? (
            <Badge className="absolute top-3 right-3 border-primary/20 bg-background/90 text-foreground backdrop-blur-sm">
              {item.badge}
            </Badge>
          ) : null}
        </div>

        <div className="space-y-1.5 p-4">
          <h3 className="truncate text-base font-semibold tracking-tight group-hover:text-primary">
            {item.title}
          </h3>
          {item.subtitle ? (
            <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {item.subtitle}
            </p>
          ) : null}
          {item.meta ? (
            <p className="pt-0.5 text-xs text-muted-foreground/80">{item.meta}</p>
          ) : null}
        </div>
      </Link>
    </MotionCard>
  );
}
