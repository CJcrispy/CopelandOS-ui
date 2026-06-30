"use client";

import { BookOpen, Calendar, ChefHat, Gamepad2, Users } from "lucide-react";

import { FadeIn } from "@/shared/components/motion";
import { PageContainer } from "@/shared/components/page-container";
import { SectionHeader } from "@/shared/components/section-header";

const overviewItems = [
  {
    icon: BookOpen,
    title: "Family library",
    description: "Track books, reading progress, and shared favorites in one place.",
  },
  {
    icon: Gamepad2,
    title: "Game collection",
    description: "Organize platforms, backlogs, and what everyone is playing now.",
  },
  {
    icon: ChefHat,
    title: "Shared cookbook",
    description: "Keep recipes, cook times, and weeknight staples easy to find.",
  },
  {
    icon: Calendar,
    title: "Household calendar",
    description: "Coordinate events, reminders, and routines for the whole family.",
  },
  {
    icon: Users,
    title: "Member access",
    description: "Owners manage household members with clear roles and permissions.",
  },
];

export function QuickOverview() {
  return (
    <section className="border-y border-border/50 bg-muted/25 py-16 sm:py-20" aria-labelledby="quick-overview">
      <PageContainer>
        <FadeIn>
          <SectionHeader
            id="quick-overview"
            title="Everything your household shares, in one place"
            description="CopelandOS is a personal family management platform — calm, organized, and built for the things you actually use every day."
          />
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {overviewItems.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.05}>
              <div className="h-full rounded-2xl border border-border/60 bg-card/80 p-5 shadow-sm transition-colors hover:border-primary/25 hover:bg-card">
                <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="size-5" />
                </div>
                <h3 className="font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
