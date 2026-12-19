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
import { CONTACT_CATEGORY_OPTIONS, formatEnumLabel } from "@/shared/api/enums";
import { useDeleteContact, useSaveContact } from "@/shared/api/hooks/use-household";
import type { Contact, Person } from "@/shared/api/types";
import {
  Field,
  selectClassName,
  textareaClassName,
} from "@/shared/components/form-field";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(255),
  category: z.enum(CONTACT_CATEGORY_OPTIONS),
  personId: z.string(),
  organization: z.string().max(255),
  phone: z.string().max(50),
  email: z.union([z.literal(""), z.email("Enter a valid email address.")]),
  address: z.string().max(500),
  notes: z.string().max(5000),
  visibility: visibilitySchema,
});

type FormValues = z.infer<typeof schema>;

interface ContactDialogProps {
  /** Leave out to add a new contact. */
  contact?: Contact;
  /** Preselected person for a new contact. */
  personId?: string;
  people: Person[];
  onClose: () => void;
}

export function ContactDialog({
  contact,
  personId,
  people,
  onClose,
}: ContactDialogProps) {
  const saveContact = useSaveContact(contact?.id);
  const deleteContact = useDeleteContact();
  const linkedId = contact?.personId;
  const isLinkedHidden = linkedId && !people.some((person) => person.id === linkedId);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: contact?.name ?? "",
      category: contact?.category ?? "DOCTOR",
      personId: linkedId ?? personId ?? "",
      organization: contact?.organization ?? "",
      phone: contact?.phone ?? "",
      email: contact?.email ?? "",
      address: contact?.address ?? "",
      notes: contact?.notes ?? "",
      visibility: contact?.visibility ?? "FAMILY",
    },
  });

  const onSubmit = (values: FormValues) =>
    saveContact.mutate(
      { ...values, personId: values.personId || null },
      { onSuccess: onClose },
    );

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {contact ? `Edit ${contact.name}` : "Add a contact"}
          </DialogTitle>
          <DialogDescription>Only the name and type are required.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="contact-name" label="Name" error={errors.name?.message}>
              <Input id="contact-name" autoComplete="off" {...register("name")} />
            </Field>
            <Field id="contact-category" label="Type">
              <select
                id="contact-category"
                className={selectClassName}
                {...register("category")}
              >
                {CONTACT_CATEGORY_OPTIONS.map((category) => (
                  <option key={category} value={category}>
                    {formatEnumLabel(category)}
                  </option>
                ))}
              </select>
            </Field>
            <Field id="contact-person" label="For">
              <select
                id="contact-person"
                className={selectClassName}
                {...register("personId")}
              >
                <option value="">Whole household</option>
                {isLinkedHidden ? (
                  <option value={linkedId}>Someone private</option>
                ) : null}
                {people.map((person) => (
                  <option key={person.id} value={person.id}>
                    {person.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field
              id="contact-organization"
              label="Practice, school or company"
              error={errors.organization?.message}
            >
              <Input
                id="contact-organization"
                autoComplete="off"
                {...register("organization")}
              />
            </Field>
            <Field id="contact-phone" label="Phone" error={errors.phone?.message}>
              <Input
                id="contact-phone"
                type="tel"
                autoComplete="off"
                {...register("phone")}
              />
            </Field>
            <Field id="contact-email" label="Email" error={errors.email?.message}>
              <Input
                id="contact-email"
                inputMode="email"
                autoComplete="off"
                {...register("email")}
              />
            </Field>
          </div>
          <Field id="contact-address" label="Address" error={errors.address?.message}>
            <Input id="contact-address" autoComplete="off" {...register("address")} />
          </Field>
          <Field id="contact-notes" label="Notes" error={errors.notes?.message}>
            <textarea
              id="contact-notes"
              className={textareaClassName}
              placeholder="Hours, who to ask for"
              {...register("notes")}
            />
          </Field>
          <Field id="contact-visibility" label="Who can see this">
            <select
              id="contact-visibility"
              className={selectClassName}
              {...register("visibility")}
            >
              <VisibilityOptions />
            </select>
          </Field>
          <FormActions
            error={saveContact.error ?? deleteContact.error}
            isBusy={saveContact.isPending || deleteContact.isPending}
            onCancel={onClose}
            onDelete={
              contact
                ? () => deleteContact.mutate(contact.id, { onSuccess: onClose })
                : undefined
            }
            deleteTitle={`Delete ${contact?.name}?`}
            deleteDescription="This can't be undone."
          />
        </form>
      </DialogContent>
    </Dialog>
  );
}
