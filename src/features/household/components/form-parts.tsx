"use client";

import { useState } from "react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { getApiErrorMessage } from "@/shared/api/errors";
import { ConfirmationDialog } from "@/shared/components/confirmation-dialog";

export const visibilitySchema = z.enum(["FAMILY", "PRIVATE"]);

export function VisibilityOptions() {
  return (
    <>
      <option value="FAMILY">Family: everyone with a family login</option>
      <option value="PRIVATE">Private: only me and the account owner</option>
    </>
  );
}

interface FormActionsProps {
  error: unknown;
  isBusy: boolean;
  onCancel: () => void;
  /** Leave out when creating. */
  onDelete?: () => void;
  deleteTitle: string;
  deleteDescription: string;
}

export function FormActions({
  error,
  isBusy,
  onCancel,
  onDelete,
  deleteTitle,
  deleteDescription,
}: FormActionsProps) {
  const [isConfirming, setIsConfirming] = useState(false);

  return (
    <>
      {error ? (
        <p role="alert" className="text-destructive text-sm">
          {getApiErrorMessage(error)}
        </p>
      ) : null}
      <DialogFooter>
        {onDelete ? (
          <Button
            type="button"
            variant="destructive"
            className="sm:mr-auto"
            disabled={isBusy}
            onClick={() => setIsConfirming(true)}
          >
            Delete
          </Button>
        ) : null}
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isBusy}>
          Save
        </Button>
      </DialogFooter>
      {onDelete ? (
        <ConfirmationDialog
          open={isConfirming}
          onOpenChange={setIsConfirming}
          title={deleteTitle}
          description={deleteDescription}
          confirmLabel="Delete"
          variant="destructive"
          isLoading={isBusy}
          onConfirm={() => {
            setIsConfirming(false);
            onDelete();
          }}
        />
      ) : null}
    </>
  );
}
