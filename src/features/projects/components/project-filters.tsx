"use client";

import { Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  PROJECT_CATEGORIES,
  PROJECT_PRIORITIES,
  PROJECT_STATUSES,
} from "@/features/projects/constants";
import {
  type ProjectFiltersState,
} from "@/features/projects/lib/project-utils";
import { enumToFilterOptions, formatEnumLabel } from "@/shared/api/enums";
import { useAuth } from "@/features/auth/context/auth-context";
import { cn } from "@/lib/utils";

const selectClassName =
  "h-9 w-full min-w-[120px] rounded-md border border-border/60 bg-background/60 px-2.5 text-sm text-foreground outline-none focus-visible:border-accent/50 focus-visible:ring-2 focus-visible:ring-accent/20 sm:w-auto";

interface ProjectFiltersProps {
  filters: ProjectFiltersState;
  onChange: (filters: Partial<ProjectFiltersState>) => void;
  onReset: () => void;
}

export function ProjectFilters({ filters, onChange, onReset }: ProjectFiltersProps) {
  const { user } = useAuth();

  const hasActiveFilters =
    filters.status !== "all" ||
    filters.category !== "all" ||
    filters.priority !== "all" ||
    filters.favoritesOnly ||
    filters.ownerId !== "all";

  return (
    <div className="flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end xl:w-auto">
      <FilterSelect
        label="Status"
        value={filters.status}
        onChange={(value) =>
          onChange({ status: value as ProjectFiltersState["status"] })
        }
        options={[
          { label: "All", value: "all" },
          ...enumToFilterOptions(PROJECT_STATUSES),
        ]}
      />
      <FilterSelect
        label="Category"
        value={filters.category}
        onChange={(value) =>
          onChange({ category: value as ProjectFiltersState["category"] })
        }
        options={[
          { label: "All", value: "all" },
          ...enumToFilterOptions(PROJECT_CATEGORIES),
        ]}
      />
      <FilterSelect
        label="Priority"
        value={filters.priority}
        onChange={(value) =>
          onChange({ priority: value as ProjectFiltersState["priority"] })
        }
        options={[
          { label: "All", value: "all" },
          ...enumToFilterOptions(PROJECT_PRIORITIES),
        ]}
      />

      <div className="flex items-end gap-2">
        <Button
          type="button"
          variant={filters.favoritesOnly ? "secondary" : "outline"}
          size="sm"
          onClick={() => onChange({ favoritesOnly: !filters.favoritesOnly })}
          className="h-9"
        >
          <Star
            className={cn(
              "size-4",
              filters.favoritesOnly ? "fill-amber-400 text-amber-400" : "text-muted-foreground",
            )}
          />
          Favorites
        </Button>

        {user ? (
          <Button
            type="button"
            variant={filters.ownerId === user.id ? "secondary" : "outline"}
            size="sm"
            className="h-9"
            onClick={() =>
              onChange({ ownerId: filters.ownerId === user.id ? "all" : user.id })
            }
          >
            My projects
          </Button>
        ) : null}

        {hasActiveFilters ? (
          <Button type="button" variant="ghost" size="sm" className="h-9" onClick={onReset}>
            Reset
          </Button>
        ) : null}
      </div>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={selectClassName}
        aria-label={`Filter by ${label.toLowerCase()}`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label || formatEnumLabel(option.value)}
          </option>
        ))}
      </select>
    </div>
  );
}
