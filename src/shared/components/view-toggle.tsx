import { LayoutGrid, LibraryBig } from "lucide-react";

import { Button } from "@/components/ui/button";

const VIEWS = [
  { value: "shelf", label: "Shelf", icon: LibraryBig },
  { value: "cards", label: "Cards", icon: LayoutGrid },
] as const;

export type CollectionViewMode = (typeof VIEWS)[number]["value"];

interface ViewToggleProps {
  value: CollectionViewMode;
  onChange: (value: CollectionViewMode) => void;
}

export function ViewToggle({ value, onChange }: ViewToggleProps) {
  return (
    <div role="group" aria-label="View" className="flex gap-1">
      {VIEWS.map((view) => (
        <Button
          key={view.value}
          type="button"
          variant={value === view.value ? "secondary" : "ghost"}
          aria-pressed={value === view.value}
          onClick={() => onChange(view.value)}
        >
          <view.icon />
          {view.label}
        </Button>
      ))}
    </div>
  );
}
