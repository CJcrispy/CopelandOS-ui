import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface LabelChipProps {
  label: string;
  className?: string;
}

export function LabelChip({ label, className }: LabelChipProps) {
  return (
    <Badge
      variant="secondary"
      className={cn(
        "rounded-md border border-border/50 bg-secondary/50 px-2 py-0 text-[10px] font-medium tracking-wide uppercase",
        className,
      )}
    >
      {label}
    </Badge>
  );
}
