"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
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
import { Label } from "@/components/ui/label";
import { useCreateGame } from "@/shared/api/hooks/use-games";
import {
  GAME_GENRE_OPTIONS,
  PLATFORM_OPTIONS,
  VISIBILITY_OPTIONS,
  formatEnumLabel,
} from "@/shared/api/enums";
import { getApiErrorMessage } from "@/shared/api/errors";
import type { GameCreateRequest } from "@/shared/api/types";
import { ROUTES } from "@/shared/constants/routes";

const selectClassName =
  "flex h-10 w-full rounded-md border border-border/60 bg-background/60 px-3 text-sm outline-none focus-visible:border-accent/50 focus-visible:ring-2 focus-visible:ring-accent/20";

const schema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(255),
  genre: z.enum(GAME_GENRE_OPTIONS),
  platform: z.enum(PLATFORM_OPTIONS),
  visibility: z.enum(VISIBILITY_OPTIONS),
});

type FormValues = z.infer<typeof schema>;

interface CreateGameDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateGameDialog({ open, onOpenChange }: CreateGameDialogProps) {
  const router = useRouter();
  const createGame = useCreateGame();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      genre: "OTHER",
      platform: "PC",
      visibility: "PRIVATE",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setError(null);

    try {
      const body: GameCreateRequest = values;
      const game = await createGame.mutateAsync(body);
      reset();
      onOpenChange(false);
      router.push(ROUTES.collections.game(game.id));
    } catch (submitError) {
      setError(getApiErrorMessage(submitError));
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          reset();
          setError(null);
        }
        onOpenChange(nextOpen);
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Game</DialogTitle>
          <DialogDescription>
            Create a game with the required fields. You can enrich it later on the
            detail page.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="game-title">Title</Label>
            <Input id="game-title" {...register("title")} />
            {errors.title ? (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="game-genre">Genre</Label>
            <select id="game-genre" className={selectClassName} {...register("genre")}>
              {GAME_GENRE_OPTIONS.map((genre) => (
                <option key={genre} value={genre}>
                  {formatEnumLabel(genre)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="game-platform">Platform</Label>
            <select
              id="game-platform"
              className={selectClassName}
              {...register("platform")}
            >
              {PLATFORM_OPTIONS.map((platform) => (
                <option key={platform} value={platform}>
                  {formatEnumLabel(platform)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="game-visibility">Visibility</Label>
            <select
              id="game-visibility"
              className={selectClassName}
              {...register("visibility")}
            >
              {VISIBILITY_OPTIONS.map((visibility) => (
                <option key={visibility} value={visibility}>
                  {formatEnumLabel(visibility)}
                </option>
              ))}
            </select>
          </div>

          {error ? <p className="text-sm text-destructive">{error}</p> : null}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting || createGame.isPending}>
              Create Game
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
