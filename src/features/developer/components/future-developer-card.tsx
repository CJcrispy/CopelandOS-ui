import { Badge } from "@/components/ui/badge";
import { DeveloperCard } from "@/features/developer/components/developer-card";
import { type LucideIcon } from "lucide-react";

interface FutureDeveloperCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export function FutureDeveloperCard({ title, description, icon }: FutureDeveloperCardProps) {
  return (
    <DeveloperCard title={title} description={description} icon={icon}>
      <Badge variant="outline" className="text-muted-foreground">
        Coming Soon
      </Badge>
    </DeveloperCard>
  );
}
