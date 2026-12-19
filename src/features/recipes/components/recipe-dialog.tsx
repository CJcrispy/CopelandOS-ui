"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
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
import { RecipePhoto } from "@/features/recipes/components/recipe-photo";
import { ingredientAmount, parseIngredient, splitLines } from "@/features/recipes/lib";
import {
  RECIPE_CATEGORY_OPTIONS,
  VISIBILITY_OPTIONS,
  formatEnumLabel,
} from "@/shared/api/enums";
import { getApiErrorMessage } from "@/shared/api/errors";
import {
  useCreateRecipe,
  useImportRecipe,
  useReplaceRecipe,
} from "@/shared/api/hooks/use-recipes";
import type { Recipe } from "@/shared/api/types";
import {
  EnumOptions,
  Field,
  PillCheckbox,
  coverImageSchema,
  selectClassName,
  textareaClassName,
} from "@/shared/components/form-field";
import {
  PhotoField,
  photoSchema,
  usePhotoUpload,
} from "@/shared/components/photo-field";

const MAX_LINES = 200;

function linesSchema(maxLength: number) {
  return z
    .string()
    .refine(
      (text) => splitLines(text).length <= MAX_LINES,
      `Use up to ${MAX_LINES} lines.`,
    )
    .refine(
      (text) => splitLines(text).every((line) => line.length <= maxLength),
      `Keep each line under ${maxLength} characters.`,
    );
}
const minutesSchema = z
  .string()
  .trim()
  .regex(/^\d{0,5}$/, "Enter whole minutes.");

const schema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(255),
  description: z.string().trim().max(5000),
  imageUrl: photoSchema,
  sourceUrl: coverImageSchema,
  servings: z
    .string()
    .trim()
    .regex(/^([1-9]\d{0,3})?$/, "Enter a whole number."),
  prepTimeMinutes: minutesSchema,
  cookTimeMinutes: minutesSchema,
  categories: z.array(z.enum(RECIPE_CATEGORY_OPTIONS)),
  ingredients: linesSchema(255),
  steps: linesSchema(5000),
  visibility: z.enum(VISIBILITY_OPTIONS),
});

type FormValues = z.infer<typeof schema>;

const toNumber = (text: string) => (text ? Number(text) : null);

interface RecipeDialogProps {
  /** Leave out to add a new recipe. */
  recipe?: Recipe;
  onClose: () => void;
  onSaved?: (recipe: Recipe) => void;
}

export function RecipeDialog({ recipe, onClose, onSaved }: RecipeDialogProps) {
  const createRecipe = useCreateRecipe();
  const replaceRecipe = useReplaceRecipe(recipe?.id ?? "");
  const save = recipe ? replaceRecipe : createRecipe;
  const importRecipe = useImportRecipe();
  const uploadPhoto = usePhotoUpload();
  const [link, setLink] = useState("");

  const {
    register,
    handleSubmit,
    control,
    getValues,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: recipe?.title ?? "",
      description: recipe?.description ?? "",
      imageUrl: recipe?.imageUrl ?? "",
      sourceUrl: recipe?.sourceUrl ?? "",
      servings: String(recipe?.servings ?? ""),
      prepTimeMinutes: String(recipe?.prepTimeMinutes ?? ""),
      cookTimeMinutes: String(recipe?.cookTimeMinutes ?? ""),
      categories: recipe?.categories ?? [],
      ingredients: (recipe?.ingredients ?? [])
        .map((item) => `${ingredientAmount(item)} ${item.ingredientName}`.trim())
        .join("\n"),
      // One line is one step, so a step that was saved with line breaks is joined up.
      steps: (recipe?.steps ?? [])
        .map((step) => step.instruction.replace(/\s*\n\s*/g, " "))
        .join("\n"),
      visibility: recipe?.visibility ?? "PRIVATE",
    },
  });
  const imageUrl = useWatch({ control, name: "imageUrl" });

  const readLink = (event: React.FormEvent) => {
    event.preventDefault();
    importRecipe.mutate(link.trim(), {
      onSuccess: (found) =>
        reset({
          ...getValues(),
          title: found.title,
          description: found.description ?? "",
          imageUrl: found.imageUrl ?? "",
          sourceUrl: found.sourceUrl,
          servings: String(found.servings ?? ""),
          prepTimeMinutes: String(found.prepTimeMinutes ?? ""),
          cookTimeMinutes: String(found.cookTimeMinutes ?? ""),
          categories: found.categories,
          ingredients: found.ingredients.join("\n"),
          steps: found.steps.join("\n"),
        }),
    });
  };

  const onSubmit = (values: FormValues) =>
    save.mutate(
      {
        ...values,
        description: values.description || null,
        imageUrl: values.imageUrl || null,
        sourceUrl: values.sourceUrl || null,
        servings: toNumber(values.servings),
        prepTimeMinutes: toNumber(values.prepTimeMinutes),
        cookTimeMinutes: toNumber(values.cookTimeMinutes),
        ingredients: splitLines(values.ingredients).map(parseIngredient),
        steps: splitLines(values.steps),
      },
      {
        onSuccess: (saved) => {
          onClose();
          onSaved?.(saved);
        },
      },
    );

  return (
    // A stray click outside would throw away a whole typed recipe.
    <Dialog open disablePointerDismissal onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{recipe ? "Edit recipe" : "Add a recipe"}</DialogTitle>
          <DialogDescription>Only the title is required.</DialogDescription>
        </DialogHeader>

        {recipe ? null : (
          <form onSubmit={readLink} className="bg-muted rounded-xl p-4">
            <Field
              id="recipe-link"
              label="Found it online? Paste the link"
              error={
                importRecipe.error ? getApiErrorMessage(importRecipe.error) : undefined
              }
            >
              <div className="flex gap-2">
                <Input
                  id="recipe-link"
                  inputMode="url"
                  placeholder="https://"
                  required
                  value={link}
                  onChange={(event) => setLink(event.target.value)}
                />
                <Button
                  type="submit"
                  variant="outline"
                  disabled={importRecipe.isPending}
                >
                  {importRecipe.isPending ? "Reading…" : "Fill in"}
                </Button>
              </div>
            </Field>
            <p role="status" className="mt-2 text-sm empty:hidden">
              {importRecipe.isSuccess
                ? "Found it. Check the details, then save."
                : null}
            </p>
          </form>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Field id="recipe-title" label="Title" error={errors.title?.message}>
            <Input id="recipe-title" {...register("title")} />
          </Field>

          <PhotoField
            idPrefix="recipe"
            value={imageUrl}
            onChange={(url) => setValue("imageUrl", url)}
            linkProps={register("imageUrl")}
            upload={uploadPhoto}
            error={errors.imageUrl?.message}
          >
            <RecipePhoto src={imageUrl} />
          </PhotoField>

          <Field
            id="recipe-ingredients"
            label="Ingredients, one per line"
            error={errors.ingredients?.message}
          >
            <textarea
              id="recipe-ingredients"
              rows={7}
              className={textareaClassName}
              placeholder={"2 cups flour\n1 egg\nPinch of salt"}
              {...register("ingredients")}
            />
          </Field>
          <Field
            id="recipe-steps"
            label="Steps, one per line"
            error={errors.steps?.message}
          >
            <textarea
              id="recipe-steps"
              rows={7}
              className={textareaClassName}
              {...register("steps")}
            />
          </Field>

          <div className="grid grid-cols-3 gap-4">
            <Field
              id="recipe-prep"
              label="Prep minutes"
              error={errors.prepTimeMinutes?.message}
            >
              <Input
                id="recipe-prep"
                inputMode="numeric"
                {...register("prepTimeMinutes")}
              />
            </Field>
            <Field
              id="recipe-cook"
              label="Cook minutes"
              error={errors.cookTimeMinutes?.message}
            >
              <Input
                id="recipe-cook"
                inputMode="numeric"
                {...register("cookTimeMinutes")}
              />
            </Field>
            <Field id="recipe-servings" label="Serves" error={errors.servings?.message}>
              <Input
                id="recipe-servings"
                inputMode="numeric"
                {...register("servings")}
              />
            </Field>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">Categories</legend>
            <div className="flex flex-wrap gap-2">
              {RECIPE_CATEGORY_OPTIONS.map((category) => (
                <PillCheckbox
                  key={category}
                  label={formatEnumLabel(category)}
                  value={category}
                  {...register("categories")}
                />
              ))}
            </div>
          </fieldset>

          <Field
            id="recipe-description"
            label="Description"
            error={errors.description?.message}
          >
            <textarea
              id="recipe-description"
              className={textareaClassName}
              {...register("description")}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              id="recipe-source"
              label="Where it came from"
              error={errors.sourceUrl?.message}
            >
              <Input
                id="recipe-source"
                inputMode="url"
                placeholder="https://"
                {...register("sourceUrl")}
              />
            </Field>
            <Field id="recipe-visibility" label="Visibility">
              <select
                id="recipe-visibility"
                className={selectClassName}
                {...register("visibility")}
              >
                <EnumOptions values={VISIBILITY_OPTIONS} />
              </select>
            </Field>
          </div>

          {save.error ? (
            <p role="alert" className="text-destructive text-sm">
              {getApiErrorMessage(save.error)}
            </p>
          ) : null}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={save.isPending || uploadPhoto.isPending}>
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
