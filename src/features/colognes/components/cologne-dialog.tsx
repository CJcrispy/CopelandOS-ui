"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { FormActions } from "@/features/household/components/form-parts";
import {
  SEASON_OPTIONS,
  VISIBILITY_OPTIONS,
  formatEnumLabel,
} from "@/shared/api/enums";
import { useDeleteCologne, useSaveCologne } from "@/shared/api/hooks/use-colognes";
import type { Cologne } from "@/shared/api/types";
import { CoverImage } from "@/shared/components/cover-image";
import {
  EnumOptions,
  Field,
  PillCheckbox,
  selectClassName,
} from "@/shared/components/form-field";
import {
  PhotoField,
  photoSchema,
  usePhotoUpload,
} from "@/shared/components/photo-field";

const notesSchema = z.string().trim().max(500);

const schema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(255),
  house: z.string().trim().max(255),
  imageUrl: photoSchema,
  color: z.string(),
  topNotes: notesSchema,
  heartNotes: notesSchema,
  baseNotes: notesSchema,
  seasons: z.array(z.enum(SEASON_OPTIONS)),
  sizeMl: z
    .string()
    .trim()
    .regex(/^([1-9]\d{0,4})?$/, "Enter a whole number."),
  remainingPercent: z.string(),
  rating: z.string(),
  visibility: z.enum(VISIBILITY_OPTIONS),
});

type FormValues = z.infer<typeof schema>;

const toNumber = (text: string) => (text ? Number(text) : null);

interface CologneDialogProps {
  /** Leave out to add a new bottle. */
  cologne?: Cologne;
  onClose: () => void;
  onSaved?: (cologne: Cologne) => void;
  onDeleted?: () => void;
}

export function CologneDialog({
  cologne,
  onClose,
  onSaved,
  onDeleted,
}: CologneDialogProps) {
  const save = useSaveCologne(cologne?.id);
  const remove = useDeleteCologne();
  const uploadPhoto = usePhotoUpload();

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: cologne?.name ?? "",
      house: cologne?.house ?? "",
      imageUrl: cologne?.imageUrl ?? "",
      color: cologne?.color ?? "#c98a3d",
      topNotes: cologne?.topNotes ?? "",
      heartNotes: cologne?.heartNotes ?? "",
      baseNotes: cologne?.baseNotes ?? "",
      seasons: cologne?.seasons ?? [],
      sizeMl: String(cologne?.sizeMl ?? ""),
      remainingPercent: String(cologne?.remainingPercent ?? 100),
      rating: String(cologne?.rating ?? ""),
      visibility: cologne?.visibility ?? "PRIVATE",
    },
  });
  const [imageUrl, color, remainingPercent] = useWatch({
    control,
    name: ["imageUrl", "color", "remainingPercent"],
  });

  const onSubmit = (values: FormValues) =>
    save.mutate(
      {
        ...values,
        house: values.house || null,
        imageUrl: values.imageUrl || null,
        topNotes: values.topNotes || null,
        heartNotes: values.heartNotes || null,
        baseNotes: values.baseNotes || null,
        sizeMl: toNumber(values.sizeMl),
        remainingPercent: Number(values.remainingPercent),
        rating: toNumber(values.rating),
      },
      {
        onSuccess: (saved) => {
          onClose();
          onSaved?.(saved);
        },
      },
    );

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{cologne ? "Edit bottle" : "Add a bottle"}</DialogTitle>
          <DialogDescription>Only the name is required.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="cologne-name" label="Name" error={errors.name?.message}>
              <Input id="cologne-name" autoComplete="off" {...register("name")} />
            </Field>
            <Field id="cologne-house" label="House" error={errors.house?.message}>
              <Input
                id="cologne-house"
                autoComplete="off"
                placeholder="Who makes it"
                {...register("house")}
              />
            </Field>
          </div>

          <PhotoField
            idPrefix="cologne"
            value={imageUrl}
            onChange={(url) => setValue("imageUrl", url)}
            linkProps={register("imageUrl")}
            upload={uploadPhoto}
            error={errors.imageUrl?.message}
          >
            <CoverImage src={imageUrl}>
              <span
                aria-hidden
                className="absolute inset-0"
                style={{ backgroundColor: color }}
              />
            </CoverImage>
          </PhotoField>
          <Field
            id="cologne-color"
            label="Color of the glow, and of the bottle we draw if there's no photo"
          >
            <input
              id="cologne-color"
              type="color"
              className="border-input focus-visible:ring-ring/50 block h-10 w-20 cursor-pointer rounded-lg border bg-transparent p-1 outline-none focus-visible:ring-3"
              {...register("color")}
            />
          </Field>

          <Field id="cologne-top" label="Top notes" error={errors.topNotes?.message}>
            <Input
              id="cologne-top"
              placeholder="What you smell first"
              {...register("topNotes")}
            />
          </Field>
          <Field
            id="cologne-heart"
            label="Heart notes"
            error={errors.heartNotes?.message}
          >
            <Input
              id="cologne-heart"
              placeholder="After a few minutes"
              {...register("heartNotes")}
            />
          </Field>
          <Field id="cologne-base" label="Base notes" error={errors.baseNotes?.message}>
            <Input
              id="cologne-base"
              placeholder="What stays at the end"
              {...register("baseNotes")}
            />
          </Field>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">Best in</legend>
            <div className="flex flex-wrap gap-2">
              {SEASON_OPTIONS.map((season) => (
                <PillCheckbox
                  key={season}
                  label={formatEnumLabel(season)}
                  value={season}
                  {...register("seasons")}
                />
              ))}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              id="cologne-size"
              label="Bottle size (ml)"
              error={errors.sizeMl?.message}
            >
              <Input id="cologne-size" inputMode="numeric" {...register("sizeMl")} />
            </Field>
            <Field
              id="cologne-remaining"
              label={`How much is left: ${remainingPercent}%`}
            >
              <input
                id="cologne-remaining"
                type="range"
                min={0}
                max={100}
                step={5}
                className="accent-primary h-8 w-full cursor-pointer"
                {...register("remainingPercent")}
              />
            </Field>
            <Field id="cologne-rating" label="Your rating">
              <select
                id="cologne-rating"
                className={selectClassName}
                {...register("rating")}
              >
                <option value="">Not rated</option>
                {[5, 4, 3, 2, 1].map((stars) => (
                  <option key={stars} value={stars}>
                    {stars} out of 5
                  </option>
                ))}
              </select>
            </Field>
            <Field id="cologne-visibility" label="Visibility">
              <select
                id="cologne-visibility"
                className={selectClassName}
                {...register("visibility")}
              >
                <EnumOptions values={VISIBILITY_OPTIONS} />
              </select>
            </Field>
          </div>

          <FormActions
            error={save.error ?? remove.error}
            isBusy={save.isPending || remove.isPending || uploadPhoto.isPending}
            onCancel={onClose}
            onDelete={
              cologne
                ? () =>
                    remove.mutate(cologne.id, {
                      onSuccess: () => {
                        onClose();
                        onDeleted?.();
                      },
                    })
                : undefined
            }
            deleteTitle={`Delete ${cologne?.name}?`}
            deleteDescription="The bottle and everything you wrote about it are deleted for good."
          />
        </form>
      </DialogContent>
    </Dialog>
  );
}
