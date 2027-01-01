import { z } from "zod";

import { Label } from "@/components/ui/label";
import { formatEnumLabel } from "@/shared/api/enums";

const fieldClassName =
  "w-full rounded-lg border border-input bg-transparent px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:bg-input/30";
export const selectClassName = `${fieldClassName} h-8`;
export const textareaClassName = `${fieldClassName} min-h-20 py-1.5`;

/** Empty, or a full web address. */
export const coverImageSchema = z
  .string()
  .trim()
  .max(2048)
  .refine(
    (value) => !value || z.url({ protocol: /^https?$/ }).safeParse(value).success,
    "Enter a full link, starting with https://",
  );

export function EnumOptions({ values }: { values: readonly string[] }) {
  return values.map((value) => (
    <option key={value} value={value}>
      {formatEnumLabel(value)}
    </option>
  ));
}

/** Several of these with the same `register` name pick any number of options. */
export function PillCheckbox({
  label,
  ...props
}: { label: string } & React.ComponentProps<"input">) {
  return (
    <label className="border-input has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-ring/50 cursor-pointer rounded-full border px-3 py-1 text-sm has-focus-visible:ring-3">
      <input type="checkbox" className="sr-only" {...props} />
      {label}
    </label>
  );
}

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}

export function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p role="alert" className="text-destructive text-sm">
          {error}
        </p>
      ) : null}
    </div>
  );
}
