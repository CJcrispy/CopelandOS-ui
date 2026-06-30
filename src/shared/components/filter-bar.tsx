import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface FilterOption {
  label: string;
  value: string;
}

interface FilterBarProps {
  options: FilterOption[];
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export function FilterBar({ options, value, onChange, className }: FilterBarProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <Button
        type="button"
        variant={!value ? "secondary" : "ghost"}
        size="sm"
        onClick={() => onChange?.("")}
      >
        All
      </Button>
      {options.map((option) => (
        <Button
          key={option.value}
          type="button"
          variant={value === option.value ? "secondary" : "ghost"}
          size="sm"
          onClick={() => onChange?.(option.value)}
        >
          {option.label}
        </Button>
      ))}
      {value ? (
        <Badge variant="outline" className="ml-auto hidden sm:inline-flex">
          Filter active
        </Badge>
      ) : null}
    </div>
  );
}
