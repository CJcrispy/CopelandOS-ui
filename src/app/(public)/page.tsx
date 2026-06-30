import Link from "next/link";
import { BookOpen, ChefHat, Gamepad2 } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HomeFeaturedCollections } from "@/features/home/components/home-featured-collections";
import { HeroSection } from "@/shared/components/hero-section";
import { FadeIn } from "@/shared/components/motion";
import { PageContainer } from "@/shared/components/page-container";
import { QuickOverview } from "@/shared/components/quick-overview";
import { SectionHeader } from "@/shared/components/section-header";
import { AnimatedButton } from "@/shared/components/animated-button";
import { ROUTES } from "@/shared/constants/routes";
import { APP_NAME } from "@/shared/constants/navigation";

const collectionTypes = [
  {
    title: "Books",
    description: "Stories, shelves, and reading journeys for the whole family.",
    href: ROUTES.collections.books,
    icon: BookOpen,
  },
  {
    title: "Games",
    description: "Backlogs, platforms, and play sessions everyone enjoys.",
    href: ROUTES.collections.games,
    icon: Gamepad2,
  },
  {
    title: "Cookbook",
    description: "Family recipes and weeknight favorites worth keeping.",
    href: ROUTES.collections.recipes,
    icon: ChefHat,
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection
        eyebrow={`${APP_NAME} · Family platform`}
        title="Your household's books, games, and recipes — beautifully organized."
        description="CopelandOS is a personal family management platform. Browse shared collections publicly, then sign in to manage your dashboard, calendar, and household."
        primaryHref={ROUTES.collections.root}
        primaryLabel="Browse Collections"
        secondaryHref={ROUTES.login}
        secondaryLabel="Login"
      />

      <QuickOverview />

      <section className="py-16 sm:py-20" aria-labelledby="featured-collections">
        <PageContainer>
          <FadeIn>
            <SectionHeader
              id="featured-collections"
              title="Featured Collections"
              description="Explore what the family has added — no account required."
              href={ROUTES.collections.root}
              linkLabel="Explore all"
            />
          </FadeIn>
          <div className="grid gap-5 md:grid-cols-3">
            {collectionTypes.map((collection, index) => (
              <FadeIn key={collection.title} delay={index * 0.08}>
                <Link href={collection.href} className="group block h-full">
                  <Card className="card-lift h-full border-border/60 bg-card shadow-sm hover:-translate-y-1 hover:border-primary/35 hover:shadow-lg motion-reduce:hover:translate-y-0">
                    <CardHeader className="space-y-4">
                      <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <collection.icon className="size-5" />
                      </div>
                      <CardTitle className="text-xl tracking-tight">
                        {collection.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {collection.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </FadeIn>
            ))}
          </div>
        </PageContainer>
      </section>

      <HomeFeaturedCollections />

      <section className="border-t border-border/50 bg-muted/20 py-16">
        <PageContainer className="text-center">
          <FadeIn>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Manage your household with CopelandOS
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-muted-foreground text-pretty">
              Sign in to access your dashboard, calendar, profile, and household
              settings.
            </p>
            <AnimatedButton size="lg" className="mt-8" render={<Link href={ROUTES.login} />}>
              Login to CopelandOS
            </AnimatedButton>
          </FadeIn>
        </PageContainer>
      </section>
    </>
  );
}
