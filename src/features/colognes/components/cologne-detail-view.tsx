"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Pencil, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/context/auth-context";
import {
  CologneAlcove,
  STONE_WALL,
} from "@/features/colognes/components/cologne-alcove";
import { CologneDialog } from "@/features/colognes/components/cologne-dialog";
import { remainingText, stockWarning } from "@/features/colognes/lib";
import { formatEnumLabel } from "@/shared/api/enums";
import { getApiErrorMessage } from "@/shared/api/errors";
import { useColognes } from "@/shared/api/hooks/use-colognes";
import type { Cologne } from "@/shared/api/types";
import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { FadeIn } from "@/shared/components/motion";
import { PageContainer } from "@/shared/components/page-container";
import { ShareButton } from "@/shared/components/share-button";
import { ROUTES } from "@/shared/constants/routes";
import { shareLines } from "@/shared/lib/share-text";
import { cn } from "@/lib/utils";

function Rating({ value }: { value: number }) {
  return (
    <span role="img" aria-label={`${value} out of 5`} className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          aria-hidden
          className={cn(
            "size-5",
            star <= value ? "fill-[#f3c27a] text-[#f3c27a]" : "text-white/40",
          )}
        />
      ))}
    </span>
  );
}

function NeighborLink({
  cologne,
  direction,
}: {
  cologne: Cologne;
  direction: "Previous" | "Next";
}) {
  const Icon = direction === "Previous" ? ArrowLeft : ArrowRight;
  return (
    <Link
      href={ROUTES.collections.cologne(cologne.id)}
      aria-label={`${direction}: ${cologne.name}`}
      className="flex size-11 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-white hover:text-black focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
    >
      <Icon className="size-5" />
    </Link>
  );
}

export function CologneDetailView({ cologneId }: { cologneId: string }) {
  const router = useRouter();
  const { user, hasRole } = useAuth();
  const { data, isLoading, error } = useColognes();
  const [isEditing, setIsEditing] = useState(false);

  if (isLoading) {
    return (
      <PageContainer className="flex justify-center py-24">
        <LoadingSpinner size="lg" />
      </PageContainer>
    );
  }

  const colognes = data ?? [];
  const index = colognes.findIndex(({ id }) => id === cologneId);
  const cologne = colognes[index];

  if (!cologne) {
    return (
      <PageContainer className="py-12">
        <p className="text-destructive text-sm">
          {error ? getApiErrorMessage(error) : "Cologne not found."}
        </p>
      </PageContainer>
    );
  }

  const previous = colognes[index - 1];
  const next = colognes[index + 1];
  const warning = stockWarning(cologne);
  const facts = [
    ["Top", cologne.topNotes],
    ["Heart", cologne.heartNotes],
    ["Base", cologne.baseNotes],
    ["Best in", cologne.seasons.map(formatEnumLabel).join(", ")],
  ].filter(([, value]) => value);

  return (
    <PageContainer className="py-8 md:py-12">
      <FadeIn>
        <div className="mb-6 flex items-center justify-between gap-4">
          <Link
            href={ROUTES.collections.colognes}
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to Cologne
          </Link>
          <div className="flex gap-2">
            <ShareButton
              content={{
                title: cologne.name,
                text: shareLines(
                  cologne.name,
                  cologne.house && `by ${cologne.house}`,
                  cologne.rating && `${cologne.rating} out of 5`,
                  ...facts.map(([label, value]) => `${label}: ${value}`),
                ),
              }}
            />
            {hasRole("OWNER") || user?.id === cologne.ownerId ? (
              <Button variant="outline" onClick={() => setIsEditing(true)}>
                <Pencil />
                Edit
              </Button>
            ) : null}
          </div>
        </div>

        <article
          className={cn(
            "grid items-center gap-10 rounded-3xl p-6 sm:p-12 md:grid-cols-[1fr_18rem] lg:gap-20 lg:pr-24",
            STONE_WALL,
          )}
        >
          <CologneAlcove
            cologne={cologne}
            className="mx-auto w-52 md:order-last md:w-full"
          />

          <div className="min-w-0 space-y-8">
            <header className="space-y-3">
              {cologne.house ? (
                <p className="text-lg wrap-anywhere text-white/75">{cologne.house}</p>
              ) : null}
              <h1 className="text-4xl leading-[1.05] font-medium text-balance wrap-anywhere sm:text-6xl">
                {cologne.name}
              </h1>
              {cologne.rating ? <Rating value={cologne.rating} /> : null}
            </header>

            {facts.length > 0 ? (
              <dl className="divide-y divide-white/15 border-y border-white/15">
                {facts.map(([label, value]) => (
                  <div key={label} className="flex gap-6 py-3">
                    <dt className="w-16 shrink-0 text-white/70">{label}</dt>
                    <dd className="min-w-0 wrap-anywhere">{value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}

            <div className="max-w-sm space-y-2">
              <p>
                {remainingText(cologne)}
                {warning ? <span className="text-[#f3c27a]"> · {warning}</span> : null}
              </p>
              <div aria-hidden className="h-2 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full ring-1 ring-white/50 ring-inset"
                  style={{
                    width: `${cologne.remainingPercent}%`,
                    backgroundColor: cologne.color,
                  }}
                />
              </div>
            </div>

            {colognes.length > 1 ? (
              <nav aria-label="Other bottles" className="flex items-center gap-4">
                {previous ? (
                  <NeighborLink cologne={previous} direction="Previous" />
                ) : null}
                {next ? <NeighborLink cologne={next} direction="Next" /> : null}
                <span className="text-sm text-white/70">
                  {index + 1} of {colognes.length}
                </span>
              </nav>
            ) : null}
          </div>
        </article>
      </FadeIn>
      {isEditing ? (
        <CologneDialog
          cologne={cologne}
          onClose={() => setIsEditing(false)}
          onDeleted={() => router.push(ROUTES.collections.colognes)}
        />
      ) : null}
    </PageContainer>
  );
}
