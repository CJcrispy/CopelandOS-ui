"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { AnimatedButton } from "@/shared/components/animated-button";
import { FadeIn } from "@/shared/components/motion";
import { PageContainer } from "@/shared/components/page-container";

interface HeroSectionProps {
  eyebrow?: string;
  title: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
  className?: string;
}

export function HeroSection({
  eyebrow = "Family collections",
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  className,
}: HeroSectionProps) {
  return (
    <section
      className={cn(
        "hero-gradient relative overflow-hidden border-b border-border/40 py-20 sm:py-28 lg:py-32",
        className,
      )}
    >
      <PageContainer className="relative">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium tracking-widest text-primary uppercase">
            {eyebrow}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty sm:text-xl">
            {description}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <AnimatedButton size="lg" render={<Link href={primaryHref} />}>
              {primaryLabel}
              <ArrowRight className="size-4" />
            </AnimatedButton>
            <AnimatedButton
              size="lg"
              variant="outline"
              render={<Link href={secondaryHref} />}
            >
              {secondaryLabel}
            </AnimatedButton>
          </div>
        </FadeIn>
      </PageContainer>
    </section>
  );
}
