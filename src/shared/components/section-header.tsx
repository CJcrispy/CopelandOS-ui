import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { AnimatedButton } from "@/shared/components/animated-button";

interface SectionHeaderProps {
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  className?: string;
  id?: string;
}

export function SectionHeader({
  title,
  description,
  href,
  linkLabel = "View all",
  className,
  id,
}: SectionHeaderProps) {
  return (
    <div
      id={id}
      className={cn("mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between", className)}
    >
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
        {description ? (
          <p className="max-w-2xl text-muted-foreground text-pretty">{description}</p>
        ) : null}
      </div>
      {href ? (
        <AnimatedButton variant="ghost" className="shrink-0 gap-1.5" render={<Link href={href} />}>
          {linkLabel}
          <ArrowRight className="size-4" />
        </AnimatedButton>
      ) : null}
    </div>
  );
}
