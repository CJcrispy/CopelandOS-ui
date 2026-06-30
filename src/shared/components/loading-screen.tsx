import { LoadingSpinner } from "@/shared/components/loading-spinner";

interface LoadingScreenProps {
  message?: string;
}

export function LoadingScreen({ message = "Loading CopelandOS..." }: LoadingScreenProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
      <LoadingSpinner size="lg" />
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  );
}
