"use client";

import { Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useAuth } from "@/features/auth/context/auth-context";

interface DetailHeaderProps {
  title: string;
  subtitle?: string;
  badges?: string[];
  onEdit?: () => void;
  onDelete?: () => void;
  className?: string;
}

export function DetailHeader({
  title,
  subtitle,
  badges = [],
  onEdit,
  onDelete,
  className,
}: DetailHeaderProps) {
  const { isAuthenticated } = useAuth();
  const canEdit = isAuthenticated;

  return (
    <header className={cn("space-y-4", className)}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-3">
          {badges.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {badges.map((badge) => (
                <Badge key={badge} variant="secondary">
                  {badge}
                </Badge>
              ))}
            </div>
          ) : null}
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
          {subtitle ? (
            <p className="max-w-2xl text-lg text-muted-foreground text-pretty">{subtitle}</p>
          ) : null}
        </div>

        {canEdit ? (
          <div className="flex shrink-0 gap-2">
            <Button type="button" variant="outline" size="sm" onClick={onEdit} disabled={!onEdit}>
              <Pencil className="size-4" />
              Edit
            </Button>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={onDelete}
              disabled={!onDelete}
            >
              <Trash2 className="size-4" />
              Delete
            </Button>
          </div>
        ) : null}
      </div>
    </header>
  );
}
