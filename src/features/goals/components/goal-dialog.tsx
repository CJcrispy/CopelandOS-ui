"use client";

import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { MAX_TITLE } from "@/features/goals/lib";
import { FormActions } from "@/features/household/components/form-parts";
import { useDeleteGoal, useUpdateGoal } from "@/shared/api/hooks/use-goals";
import type { Goal } from "@/shared/api/types";
import { Field } from "@/shared/components/form-field";

export function GoalDialog({ goal, onClose }: { goal: Goal; onClose: () => void }) {
  const updateGoal = useUpdateGoal();
  const deleteGoal = useDeleteGoal();
  const [title, setTitle] = useState(goal.title);

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit goal</DialogTitle>
        </DialogHeader>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            updateGoal.mutate({ ...goal, title }, { onSuccess: onClose });
          }}
        >
          <Field id="goal-title" label="Goal">
            <Input
              id="goal-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={MAX_TITLE}
              pattern=".*\S.*"
              title="Write a goal"
              required
            />
          </Field>
          <FormActions
            error={updateGoal.error ?? deleteGoal.error}
            isBusy={updateGoal.isPending || deleteGoal.isPending}
            onCancel={onClose}
            onDelete={() => deleteGoal.mutate(goal.id, { onSuccess: onClose })}
            deleteTitle={`Delete "${goal.title}"?`}
            deleteDescription="It also leaves your bingo card. This can't be undone."
          />
        </form>
      </DialogContent>
    </Dialog>
  );
}
