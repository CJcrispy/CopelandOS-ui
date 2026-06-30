import { cn } from "@/lib/utils";

interface CardGridProps {
  children: React.ReactNode;
  className?: string;
  columns?: "2" | "3" | "4" | "auto";
}

const columnClasses = {
  "2": "grid-cols-1 sm:grid-cols-2",
  "3": "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  "4": "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  auto: "grid-cols-[repeat(auto-fill,minmax(240px,1fr))]",
};

export function CardGrid({ children, className, columns = "3" }: CardGridProps) {
  return (
    <div className={cn("grid gap-5 md:gap-6", columnClasses[columns], className)}>
      {children}
    </div>
  );
}
