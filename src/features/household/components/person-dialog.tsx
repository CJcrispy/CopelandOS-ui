"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  FormActions,
  visibilitySchema,
  VisibilityOptions,
} from "@/features/household/components/form-parts";
import { useDeletePerson, useSavePerson } from "@/shared/api/hooks/use-household";
import type { Person } from "@/shared/api/types";
import {
  Field,
  selectClassName,
  textareaClassName,
} from "@/shared/components/form-field";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(255),
  birthDate: z.string(),
  notes: z.string().max(5000),
  visibility: visibilitySchema,
});

type FormValues = z.infer<typeof schema>;

interface PersonDialogProps {
  /** Leave out to add someone new. */
  person?: Person;
  onClose: () => void;
}

export function PersonDialog({ person, onClose }: PersonDialogProps) {
  const savePerson = useSavePerson(person?.id);
  const deletePerson = useDeletePerson();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: person?.name ?? "",
      birthDate: person?.birthDate ?? "",
      notes: person?.notes ?? "",
      visibility: person?.visibility ?? "FAMILY",
    },
  });

  const onSubmit = (values: FormValues) =>
    savePerson.mutate(
      { ...values, birthDate: values.birthDate || null },
      { onSuccess: onClose },
    );

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{person ? `Edit ${person.name}` : "Add a person"}</DialogTitle>
          <DialogDescription>They don&apos;t need a login.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Field id="person-name" label="Name" error={errors.name?.message}>
            <Input id="person-name" autoComplete="off" {...register("name")} />
          </Field>
          <Field id="person-birth-date" label="Date of birth">
            <Input id="person-birth-date" type="date" {...register("birthDate")} />
          </Field>
          <Field id="person-notes" label="Notes" error={errors.notes?.message}>
            <textarea
              id="person-notes"
              className={textareaClassName}
              placeholder="Allergies, sizes, student number"
              {...register("notes")}
            />
          </Field>
          <Field id="person-visibility" label="Who can see this">
            <select
              id="person-visibility"
              className={selectClassName}
              {...register("visibility")}
            >
              <VisibilityOptions />
            </select>
          </Field>
          <FormActions
            error={savePerson.error ?? deletePerson.error}
            isBusy={savePerson.isPending || deletePerson.isPending}
            onCancel={onClose}
            onDelete={
              person
                ? () => deletePerson.mutate(person.id, { onSuccess: onClose })
                : undefined
            }
            deleteTitle={`Delete ${person?.name}?`}
            deleteDescription="Their notes are deleted for good. Their contacts are kept and move to Whole household."
          />
        </form>
      </DialogContent>
    </Dialog>
  );
}
