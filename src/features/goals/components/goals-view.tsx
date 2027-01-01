"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Pencil, Shuffle } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { bingoCardImage } from "@/features/goals/card-image";
import { BingoCard } from "@/features/goals/components/bingo-card";
import { GoalDialog } from "@/features/goals/components/goal-dialog";
import { finishedLines, MAX_TITLE, toCard } from "@/features/goals/lib";
import { splitLines } from "@/features/recipes/lib";
import { getApiErrorMessage } from "@/shared/api/errors";
import {
  useAddGoals,
  useGoals,
  useShuffleGoals,
  useUpdateGoal,
} from "@/shared/api/hooks/use-goals";
import type { Goal } from "@/shared/api/types";
import { ConfirmationDialog } from "@/shared/components/confirmation-dialog";
import { Field, textareaClassName } from "@/shared/components/form-field";
import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { PageHeader } from "@/shared/components/page-header";
import { ShareButton } from "@/shared/components/share-button";
import { cn } from "@/lib/utils";

export function GoalsView() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  const { data, error, isPending } = useGoals(year);
  const shuffleGoals = useShuffleGoals(year);
  const updateGoal = useUpdateGoal();
  const [isConfirming, setIsConfirming] = useState(false);
  const [editing, setEditing] = useState<Goal | null>(null);

  const goals = data ?? [];
  const card = toCard(goals);
  const doneCount = goals.filter((goal) => goal.done).length;
  const bingos = finishedLines(card).length;

  const showError = (mutationError: unknown) =>
    toast.error(getApiErrorMessage(mutationError));
  const shuffle = () => shuffleGoals.mutate(undefined, { onError: showError });

  const toggle = (goal: Goal) => {
    const updated = { ...goal, done: !goal.done };
    updateGoal.mutate(updated, {
      onError: showError,
      onSuccess: () => {
        const next = toCard(
          goals.map((item) => (item.id === goal.id ? updated : item)),
        );
        if (finishedLines(next).length > bingos) toast.success("Bingo!");
      },
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Goals"
        description="Type in your goals for the year and get a random bingo card. Only you can see them."
        actions={
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon-lg"
              aria-label="Previous year"
              onClick={() => setYear(year - 1)}
            >
              <ChevronLeft />
            </Button>
            <span className="font-heading text-xl font-semibold" aria-live="polite">
              {year}
            </span>
            <Button
              variant="ghost"
              size="icon-lg"
              aria-label="Next year"
              onClick={() => setYear(year + 1)}
            >
              <ChevronRight />
            </Button>
          </div>
        }
      />

      {error ? (
        <p role="alert" className="text-destructive text-sm">
          {getApiErrorMessage(error)}
        </p>
      ) : isPending ? (
        <div className="flex justify-center py-16">
          <LoadingSpinner />
        </div>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <section aria-label={`${year} bingo card`} className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <p className="mr-auto text-sm">
                {doneCount} of {goals.length} done
                {bingos > 0
                  ? ` · ${bingos} ${bingos === 1 ? "bingo" : "bingos"}`
                  : null}
              </p>
              <Button
                variant="outline"
                disabled={goals.length === 0 || shuffleGoals.isPending}
                onClick={() => (doneCount > 0 ? setIsConfirming(true) : shuffle())}
              >
                <Shuffle />
                Shuffle
              </Button>
              <ShareButton
                disabled={goals.length === 0}
                content={{
                  title: `${year} Goal Bingo`,
                  file: () => bingoCardImage(card, year),
                }}
              />
            </div>
            <BingoCard
              card={card}
              onToggle={toggle}
              onEmptyClick={() => document.getElementById("new-goals")?.focus()}
            />
          </section>

          <section
            className={cn(
              "border-border bg-card space-y-5 rounded-3xl border p-5",
              // On phones, an empty card would push the typing box off the screen.
              goals.length === 0 && "order-first lg:order-none",
            )}
          >
            <AddGoalsForm key={year} year={year} />
            {goals.length > 0 ? (
              <ul className="divide-border divide-y">
                {goals.map((goal) => (
                  <li key={goal.id} className="flex items-center gap-3 py-1">
                    <label className="flex min-w-0 flex-1 items-center gap-3 py-2">
                      <input
                        type="checkbox"
                        checked={goal.done}
                        onChange={() => toggle(goal)}
                        className="accent-primary size-4 shrink-0"
                      />
                      <span
                        className={cn(
                          "min-w-0 wrap-anywhere",
                          goal.done && "text-muted-foreground line-through",
                        )}
                      >
                        {goal.title}
                      </span>
                      {goal.square === null ? (
                        <span className="text-muted-foreground ml-auto shrink-0 text-xs">
                          Not on card
                        </span>
                      ) : null}
                    </label>
                    <Button
                      variant="ghost"
                      size="icon-lg"
                      aria-label={`Edit ${goal.title}`}
                      onClick={() => setEditing(goal)}
                    >
                      <Pencil />
                    </Button>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        </div>
      )}

      <ConfirmationDialog
        open={isConfirming}
        onOpenChange={setIsConfirming}
        title="Shuffle the card?"
        description="Every goal moves to a new square, so bingos you already have may be lost. Finished goals stay finished."
        confirmLabel="Shuffle"
        onConfirm={() => {
          setIsConfirming(false);
          shuffle();
        }}
      />
      {editing ? <GoalDialog goal={editing} onClose={() => setEditing(null)} /> : null}
    </div>
  );
}

function AddGoalsForm({ year }: { year: number }) {
  const addGoals = useAddGoals(year);
  const [text, setText] = useState("");
  const [error, setError] = useState<string>();

  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        const titles = splitLines(text);
        const tooLong = titles.find((title) => title.length > MAX_TITLE);
        if (titles.length === 0) return setError("Write at least one goal.");
        if (titles.length > 100) return setError("Add up to 100 goals at a time.");
        if (tooLong) {
          return setError(
            `Keep each goal under ${MAX_TITLE} characters: "${tooLong.slice(0, 40)}…"`,
          );
        }
        setError(undefined);
        addGoals.mutate(titles, {
          onSuccess: () => setText(""),
          onError: (addError) => setError(getApiErrorMessage(addError)),
        });
      }}
    >
      <Field id="new-goals" label="Add goals, one per line" error={error}>
        <textarea
          id="new-goals"
          className={textareaClassName}
          rows={5}
          placeholder={"Read 12 books\nRun a 5K"}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      </Field>
      <p className="text-muted-foreground text-sm">
        The card holds 24 goals, plus a free square in the middle.
      </p>
      <Button type="submit" disabled={addGoals.isPending}>
        Add to card
      </Button>
    </form>
  );
}
