"use client";

import { useState } from "react";
import {
  Baby,
  GraduationCap,
  Lock,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Pill,
  Plus,
  Siren,
  Stethoscope,
  UserRound,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/context/auth-context";
import { ContactDialog } from "@/features/household/components/contact-dialog";
import { PersonDialog } from "@/features/household/components/person-dialog";
import { phoneHref } from "@/features/household/lib";
import { formatProjectDate } from "@/features/projects/lib/project-utils";
import { formatEnumLabel } from "@/shared/api/enums";
import { getApiErrorMessage } from "@/shared/api/errors";
import { useContacts, usePeople } from "@/shared/api/hooks/use-household";
import type { Contact, ContactCategory, Person } from "@/shared/api/types";
import { EmptyState } from "@/shared/components/empty-state";
import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { PageHeader } from "@/shared/components/page-header";
import { ShareButton } from "@/shared/components/share-button";
import { shareLines } from "@/shared/lib/share-text";

const CATEGORY_ICONS: Record<ContactCategory, LucideIcon> = {
  DOCTOR: Stethoscope,
  DENTIST: Stethoscope,
  PHARMACY: Pill,
  SCHOOL: GraduationCap,
  CHILDCARE: Baby,
  EMERGENCY: Siren,
  HOME_SERVICE: Wrench,
  OTHER: UserRound,
};

type OpenDialog =
  | { type: "person"; person?: Person }
  | { type: "contact"; contact?: Contact; personId?: string };

export function CommandCenterView() {
  const { user, hasRole } = useAuth();
  const peopleQuery = usePeople();
  const contactsQuery = useContacts();
  const [dialog, setDialog] = useState<OpenDialog | null>(null);

  const people = peopleQuery.data ?? [];
  const contacts = contactsQuery.data ?? [];
  const error = peopleQuery.error ?? contactsQuery.error;
  const isLoading = peopleQuery.isPending || contactsQuery.isPending;

  const canEdit = (record: Person | Contact) =>
    hasRole("OWNER") || record.ownerId === user?.id;
  // Includes contacts whose person this user is not allowed to see.
  const householdContacts = contacts.filter(
    (contact) => !people.some((person) => person.id === contact.personId),
  );

  const renderContacts = (items: Contact[]) =>
    items.length === 0 ? (
      <p className="text-muted-foreground text-sm">No contacts yet.</p>
    ) : (
      <ul className="divide-border divide-y">
        {items.map((contact) => (
          <ContactRow
            key={contact.id}
            contact={contact}
            onEdit={
              canEdit(contact)
                ? () => setDialog({ type: "contact", contact })
                : undefined
            }
          />
        ))}
      </ul>
    );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Command center"
        description="The people in your household, and who to call for them."
        actions={
          <>
            <Button
              variant="outline"
              size="lg"
              onClick={() => setDialog({ type: "person" })}
            >
              <Plus /> Add person
            </Button>
            <Button size="lg" onClick={() => setDialog({ type: "contact" })}>
              <Plus /> Add contact
            </Button>
          </>
        }
      />

      {error ? (
        <p role="alert" className="text-destructive text-sm">
          {getApiErrorMessage(error)}
        </p>
      ) : isLoading ? (
        <div className="flex justify-center py-16">
          <LoadingSpinner />
        </div>
      ) : people.length === 0 && contacts.length === 0 ? (
        <EmptyState
          icon={Users}
          title="Start with a person"
          description="Add yourself or your child, then the doctors, school and other numbers that go with them."
          actionLabel="Add person"
          onAction={() => setDialog({ type: "person" })}
        />
      ) : (
        <div className="grid items-start gap-4 lg:grid-cols-2">
          {people.map((person) => (
            <HouseholdCard
              key={person.id}
              title={person.name}
              subtitle={
                person.birthDate ? `Born ${formatProjectDate(person.birthDate)}` : null
              }
              notes={person.notes}
              isPrivate={person.visibility === "PRIVATE"}
              onEdit={
                canEdit(person)
                  ? () => setDialog({ type: "person", person })
                  : undefined
              }
              onAddContact={() => setDialog({ type: "contact", personId: person.id })}
            >
              {renderContacts(
                contacts.filter((contact) => contact.personId === person.id),
              )}
            </HouseholdCard>
          ))}
          <HouseholdCard
            title="Whole household"
            onAddContact={() => setDialog({ type: "contact" })}
          >
            {renderContacts(householdContacts)}
          </HouseholdCard>
        </div>
      )}

      {dialog?.type === "person" ? (
        <PersonDialog person={dialog.person} onClose={() => setDialog(null)} />
      ) : null}
      {dialog?.type === "contact" ? (
        <ContactDialog
          contact={dialog.contact}
          personId={dialog.personId}
          people={people}
          onClose={() => setDialog(null)}
        />
      ) : null}
    </div>
  );
}

interface HouseholdCardProps {
  title: string;
  subtitle?: string | null;
  notes?: string | null;
  isPrivate?: boolean;
  onEdit?: () => void;
  onAddContact: () => void;
  children: React.ReactNode;
}

function HouseholdCard({
  title,
  subtitle,
  notes,
  isPrivate,
  onEdit,
  onAddContact,
  children,
}: HouseholdCardProps) {
  return (
    <section className="border-border bg-card text-card-foreground min-w-0 rounded-3xl border p-5">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-heading flex items-center gap-2 text-xl font-semibold wrap-anywhere">
            {title}
            {isPrivate ? <PrivateIcon /> : null}
          </h2>
          {subtitle ? (
            <p className="text-muted-foreground text-sm">{subtitle}</p>
          ) : null}
        </div>
        <div className="flex shrink-0 gap-1">
          {onEdit ? (
            <Button
              variant="ghost"
              size="icon-lg"
              aria-label={`Edit ${title}`}
              onClick={onEdit}
            >
              <Pencil />
            </Button>
          ) : null}
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label={`Add contact for ${title}`}
            onClick={onAddContact}
          >
            <Plus />
          </Button>
        </div>
      </div>
      {notes ? (
        <p className="bg-muted mb-3 rounded-2xl px-4 py-3 text-sm wrap-anywhere whitespace-pre-line">
          {notes}
        </p>
      ) : null}
      {children}
    </section>
  );
}

function ContactRow({ contact, onEdit }: { contact: Contact; onEdit?: () => void }) {
  const Icon = CATEGORY_ICONS[contact.category];

  return (
    <li className="flex items-start gap-3 py-3 last:pb-0">
      <span className="bg-muted text-muted-foreground flex size-9 shrink-0 items-center justify-center rounded-full">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1 space-y-1 text-sm wrap-anywhere">
        <h3 className="flex items-center gap-2 font-medium">
          {contact.name}
          {contact.visibility === "PRIVATE" ? <PrivateIcon /> : null}
        </h3>
        <p className="text-muted-foreground">
          {[formatEnumLabel(contact.category), contact.organization]
            .filter(Boolean)
            .join(" · ")}
        </p>
        {contact.phone ? (
          <ContactLine icon={Phone} href={phoneHref(contact.phone)}>
            {contact.phone}
          </ContactLine>
        ) : null}
        {contact.email ? (
          <ContactLine icon={Mail} href={`mailto:${contact.email}`}>
            {contact.email}
          </ContactLine>
        ) : null}
        {contact.address ? (
          <ContactLine icon={MapPin}>{contact.address}</ContactLine>
        ) : null}
        {contact.notes ? (
          <p className="text-muted-foreground whitespace-pre-line">{contact.notes}</p>
        ) : null}
      </div>
      <ShareButton
        iconOnly
        variant="ghost"
        size="icon-lg"
        content={{
          title: contact.name,
          // Notes stay out: they can hold things meant for the family only.
          text: shareLines(
            contact.name,
            contact.organization,
            contact.phone,
            contact.email,
            contact.address,
          ),
        }}
      />
      {onEdit ? (
        <Button
          variant="ghost"
          size="icon-lg"
          aria-label={`Edit ${contact.name}`}
          onClick={onEdit}
        >
          <Pencil />
        </Button>
      ) : null}
    </li>
  );
}

interface ContactLineProps {
  icon: LucideIcon;
  href?: string;
  children: React.ReactNode;
}

function ContactLine({ icon: Icon, href, children }: ContactLineProps) {
  const content = (
    <>
      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
      {children}
    </>
  );
  return href ? (
    <a
      href={href}
      className="focus-visible:ring-ring flex w-fit items-center gap-2 rounded py-1 font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-2"
    >
      {content}
    </a>
  ) : (
    <p className="flex items-center gap-2 py-1">{content}</p>
  );
}

function PrivateIcon() {
  return (
    <Lock
      className="text-muted-foreground size-3.5 shrink-0"
      role="img"
      aria-label="Private"
    />
  );
}
