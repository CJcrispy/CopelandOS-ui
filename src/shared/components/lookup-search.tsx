"use client";

import type { UseMutationResult } from "@tanstack/react-query";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getApiErrorMessage } from "@/shared/api/errors";
import { CoverImage } from "@/shared/components/cover-image";
import { Field } from "@/shared/components/form-field";

interface Match {
  title: string;
  coverImage?: string | null;
}

interface LookupSearchProps<T extends Match> {
  id: string;
  label: string;
  search: UseMutationResult<T[], Error, string>;
  /** The small line under the title, e.g. author and year. */
  describe: (match: T) => string;
  onPick: (match: T) => void;
}

/** Searches by name and fills the form below with the match the user picks. */
export function LookupSearch<T extends Match>({
  id,
  label,
  search,
  describe,
  onPick,
}: LookupSearchProps<T>) {
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setPicked(false);
    search.mutate(query.trim());
  };

  const pick = (match: T) => {
    setPicked(true);
    onPick(match);
  };

  return (
    <form onSubmit={submit} className="bg-muted space-y-2 rounded-xl p-4">
      <Field
        id={id}
        label={label}
        error={search.error ? getApiErrorMessage(search.error) : undefined}
      >
        <div className="flex gap-2">
          <Input
            id={id}
            required
            maxLength={200}
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <Button type="submit" variant="outline" disabled={search.isPending}>
            {search.isPending ? "Searching…" : "Search"}
          </Button>
        </div>
      </Field>

      <p role="status" className="text-sm empty:hidden">
        {picked
          ? "Filled in. Check the details, then save."
          : search.data?.length === 0
            ? "No matches. You can fill in the details by hand."
            : null}
      </p>

      {!picked && search.data?.length ? (
        <ul className="max-h-64 space-y-1 overflow-y-auto">
          {search.data.map((match, index) => (
            <li key={index}>
              <button
                type="button"
                onClick={() => pick(match)}
                className="hover:bg-background focus-visible:ring-ring/50 flex w-full items-center gap-3 rounded-lg p-1.5 text-left outline-none focus-visible:ring-3"
              >
                <span className="bg-background relative h-14 w-10 shrink-0 overflow-hidden rounded">
                  <CoverImage src={match.coverImage}>{null}</CoverImage>
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">
                    {match.title}
                  </span>
                  <span className="text-muted-foreground block truncate text-xs">
                    {describe(match)}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </form>
  );
}
