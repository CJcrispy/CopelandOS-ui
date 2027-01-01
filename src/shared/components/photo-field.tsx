"use client";

import { useMutation } from "@tanstack/react-query";
import { useId } from "react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getApiErrorMessage } from "@/shared/api/errors";
import { photosApi } from "@/shared/api/services/photos";
import { Field, coverImageSchema } from "@/shared/components/form-field";
import { shrinkPhoto } from "@/shared/lib/shrink-photo";

const UPLOADED_PHOTO = "/api/photos/";

/** Empty, a full web address, or a photo uploaded here. */
export const photoSchema = z
  .string()
  .trim()
  .refine(
    (value) =>
      value.startsWith(UPLOADED_PHOTO) || coverImageSchema.safeParse(value).success,
    "Enter a full link, starting with https://",
  );

export function usePhotoUpload() {
  return useMutation({
    mutationFn: async (file: File) => photosApi.upload(await shrinkPhoto(file)),
  });
}

interface PhotoFieldProps {
  idPrefix: string;
  value: string;
  onChange: (url: string) => void;
  /** From `register`, for the link box. */
  linkProps: React.ComponentProps<"input">;
  upload: ReturnType<typeof usePhotoUpload>;
  error?: string;
  /** The preview. */
  children: React.ReactNode;
}

export function PhotoField({
  idPrefix,
  value,
  onChange,
  linkProps,
  upload,
  error,
  children,
}: PhotoFieldProps) {
  const hintId = useId();

  return (
    <div className="flex gap-4">
      <div className="relative aspect-[4/5] w-24 shrink-0 self-start overflow-hidden rounded-xl">
        {children}
      </div>
      <div className="min-w-0 flex-1 space-y-3">
        <Field
          id={`${idPrefix}-photo`}
          label="Photo"
          error={upload.error ? getApiErrorMessage(upload.error) : undefined}
        >
          <Input
            id={`${idPrefix}-photo`}
            type="file"
            accept="image/*"
            aria-describedby={hintId}
            disabled={upload.isPending}
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              upload.mutate(file, { onSuccess: ({ url }) => onChange(url) });
            }}
          />
          <p id={hintId} className="text-muted-foreground text-sm">
            {upload.isPending
              ? "Uploading…"
              : "Uploaded photos open for anyone who has their link."}
          </p>
        </Field>
        {value.startsWith(UPLOADED_PHOTO) ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onChange("")}
          >
            Remove photo
          </Button>
        ) : (
          <Field id={`${idPrefix}-image-url`} label="Or a photo link" error={error}>
            <Input
              id={`${idPrefix}-image-url`}
              inputMode="url"
              placeholder="https://"
              {...linkProps}
            />
          </Field>
        )}
      </div>
    </div>
  );
}
