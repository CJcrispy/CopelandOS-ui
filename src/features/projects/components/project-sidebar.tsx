import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PLACEHOLDER_SECTIONS } from "@/features/projects/constants";

export function ProjectSidebar() {
  return (
    <aside className="space-y-4">
      {PLACEHOLDER_SECTIONS.map((section) => (
        <Card key={section.title} className="border-border/60 bg-card/80">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{section.title}</CardTitle>
            <CardDescription>{section.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-dashed border-border/50 bg-muted/20 px-4 py-8 text-center">
              <p className="text-sm font-medium text-muted-foreground">Coming Soon</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </aside>
  );
}
