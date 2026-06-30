"use client";

import { Sparkles } from "lucide-react";

import { useAuth } from "@/features/auth/context/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function WelcomeCard() {
  const { user } = useAuth();
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <Card className="border-border/60 bg-gradient-to-br from-card via-card to-muted/30">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2 text-primary">
          <Sparkles className="size-4" />
          <span className="text-xs font-medium tracking-wide uppercase">
            Dashboard
          </span>
        </div>
        <CardTitle className="text-2xl font-semibold">
          {greeting}, {user?.displayName?.split(" ")[0] ?? "there"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="max-w-xl text-sm text-muted-foreground">
          Your personal hub for books, games, recipes, and calendar events. Pick up
          where you left off or explore what&apos;s new.
        </p>
      </CardContent>
    </Card>
  );
}
