"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  GAME_GENRE_OPTIONS,
  GAME_STATUS_OPTIONS,
  PLATFORM_OPTIONS,
  VISIBILITY_OPTIONS,
  formatEnumLabel,
} from "@/shared/api/enums";
import { getApiErrorMessage } from "@/shared/api/errors";
import {
  useCreateGame,
  useLookupGames,
  useUpdateGame,
} from "@/shared/api/hooks/use-games";
import type { Game, GameMatch } from "@/shared/api/types";
import {
  EnumOptions,
  Field,
  coverImageSchema,
  selectClassName,
} from "@/shared/components/form-field";
import { LookupSearch } from "@/shared/components/lookup-search";

const schema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(255),
  coverImage: coverImageSchema,
  releaseDate: z.string(),
  platform: z.enum(PLATFORM_OPTIONS),
  gameStatus: z.enum(GAME_STATUS_OPTIONS),
  genre: z.enum(GAME_GENRE_OPTIONS),
  visibility: z.enum(VISIBILITY_OPTIONS),
});

type FormValues = z.infer<typeof schema>;

interface GameDialogProps {
  /** Leave out to add a new game. */
  game?: Game;
  onClose: () => void;
  onSaved?: (game: Game) => void;
}

export function GameDialog({ game, onClose, onSaved }: GameDialogProps) {
  const createGame = useCreateGame();
  const updateGame = useUpdateGame(game?.id ?? "");
  const save = game ? updateGame : createGame;
  const lookup = useLookupGames();

  const {
    register,
    handleSubmit,
    setError,
    reset,
    getValues,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: game?.title ?? "",
      coverImage: game?.coverImage ?? "",
      releaseDate: game?.releaseDate ?? "",
      platform: game?.platform ?? "PC",
      gameStatus: game?.gameStatus ?? "WISHLIST",
      genre: game?.genre ?? "OTHER",
      visibility: game?.visibility ?? "PRIVATE",
    },
  });

  const fillIn = (match: GameMatch) => {
    const values = getValues();
    reset({
      ...values,
      title: match.title,
      coverImage: match.coverImage ?? "",
      releaseDate: match.releaseDate ?? "",
      genre: match.genre,
      // Keep the chosen platform if the game is on it.
      platform: match.platforms.includes(values.platform)
        ? values.platform
        : (match.platforms[0] ?? values.platform),
    });
  };

  const onSubmit = (values: FormValues) => {
    // The API ignores an empty date, so saving would silently keep the old one.
    if (game?.releaseDate && !values.releaseDate) {
      setError("releaseDate", {
        message: "A saved date can be changed but not removed yet.",
      });
      return;
    }
    save.mutate(
      { ...values, releaseDate: values.releaseDate || undefined },
      {
        onSuccess: (saved) => {
          onClose();
          onSaved?.(saved);
        },
      },
    );
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{game ? "Edit game" : "Add a game"}</DialogTitle>
          <DialogDescription>Only the title is required.</DialogDescription>
        </DialogHeader>

        {game ? null : (
          <LookupSearch
            id="game-lookup"
            label="Search by title"
            search={lookup}
            describe={(match) =>
              [match.releaseDate?.slice(0, 4), ...match.platforms.map(formatEnumLabel)]
                .filter(Boolean)
                .join(" · ")
            }
            onPick={fillIn}
          />
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Field id="game-title" label="Title" error={errors.title?.message}>
            <Input id="game-title" {...register("title")} />
          </Field>
          <Field
            id="game-cover"
            label="Cover image link"
            error={errors.coverImage?.message}
          >
            <Input
              id="game-cover"
              inputMode="url"
              placeholder="https://"
              {...register("coverImage")}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="game-platform" label="Platform">
              <select
                id="game-platform"
                className={selectClassName}
                {...register("platform")}
              >
                <EnumOptions values={PLATFORM_OPTIONS} />
              </select>
            </Field>
            <Field id="game-status" label="Status">
              <select
                id="game-status"
                className={selectClassName}
                {...register("gameStatus")}
              >
                <EnumOptions values={GAME_STATUS_OPTIONS} />
              </select>
            </Field>
            <Field id="game-genre" label="Genre">
              <select
                id="game-genre"
                className={selectClassName}
                {...register("genre")}
              >
                <EnumOptions values={GAME_GENRE_OPTIONS} />
              </select>
            </Field>
            <Field id="game-visibility" label="Visibility">
              <select
                id="game-visibility"
                className={selectClassName}
                {...register("visibility")}
              >
                <EnumOptions values={VISIBILITY_OPTIONS} />
              </select>
            </Field>
          </div>
          <Field
            id="game-release-date"
            label="Release date"
            error={errors.releaseDate?.message}
          >
            <Input
              id="game-release-date"
              type="date"
              max="9999-12-31"
              {...register("releaseDate")}
            />
          </Field>

          {save.error ? (
            <p role="alert" className="text-destructive text-sm">
              {getApiErrorMessage(save.error)}
            </p>
          ) : null}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={save.isPending}>
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
