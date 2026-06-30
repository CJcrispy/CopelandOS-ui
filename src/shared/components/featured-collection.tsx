import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { AnimatedButton } from "@/shared/components/animated-button";
import { CardGrid } from "@/shared/components/card-grid";
import { CollectionCard } from "@/shared/components/collection-card";
import { FadeIn } from "@/shared/components/motion";
import { PageContainer } from "@/shared/components/page-container";
import { SectionHeader } from "@/shared/components/section-header";
import { ROUTES } from "@/shared/constants/routes";
import type { CollectionItem, CollectionType } from "@/shared/types";

interface FeaturedCollectionProps {
  title: string;
  description?: string;
  items: CollectionItem[];
  collectionType: CollectionType;
  href: string;
  aspect?: "portrait" | "landscape";
  className?: string;
  id?: string;
  emptyMessage?: string;
}

function itemHref(type: CollectionType, item: CollectionItem) {
  switch (type) {
    case "books":
      return ROUTES.collections.book(item.id);
    case "games":
      return ROUTES.collections.game(item.id);
    case "recipes":
      return ROUTES.collections.recipe(item.id);
  }
}

export function FeaturedCollection({
  title,
  description,
  items,
  collectionType,
  href,
  aspect = "portrait",
  className,
  id,
  emptyMessage = "Nothing here yet.",
}: FeaturedCollectionProps) {
  return (
    <section className={cn("py-4", className)} aria-labelledby={id}>
      <PageContainer>
        <FadeIn>
          <SectionHeader
            id={id}
            title={title}
            description={description}
            href={href}
          />
        </FadeIn>
        {items.length > 0 ? (
          <CardGrid columns="3">
            {items.map((item, index) => (
              <FadeIn key={item.id} delay={index * 0.06}>
                <CollectionCard
                  item={item}
                  href={itemHref(collectionType, item)}
                  aspect={aspect}
                  priority={index < 2}
                />
              </FadeIn>
            ))}
          </CardGrid>
        ) : (
          <p className="rounded-xl border border-dashed border-border/60 bg-muted/20 px-4 py-10 text-center text-sm text-muted-foreground">
            {emptyMessage}
          </p>
        )}
        <div className="mt-8 flex justify-center sm:hidden">
          <AnimatedButton variant="outline" render={<Link href={href} />}>
            Browse all
            <ArrowRight className="size-4" />
          </AnimatedButton>
        </div>
      </PageContainer>
    </section>
  );
}
