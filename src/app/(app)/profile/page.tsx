"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/features/auth/context/auth-context";
import { PageHeader } from "@/shared/components/page-header";
import { UserAvatar } from "@/shared/components/user-avatar";
import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { getPrimaryRole } from "@/shared/types/user";

export default function ProfilePage() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex justify-center py-24">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!user) return null;

  const memberSince = new Date(user.createdAt).toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile"
        description="Your account details and personal preferences."
      />

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Card className="border-border/60">
          <CardContent className="flex flex-col items-center gap-4 pt-6">
            <UserAvatar user={user} className="size-20" />
            <div className="text-center">
              <p className="font-medium">{user.displayName}</p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <p className="text-xs text-muted-foreground">@{user.username}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="text-base">Account overview</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-border/60 bg-muted/20 p-4">
              <p className="text-xs text-muted-foreground uppercase">Role</p>
              <p className="mt-1 font-medium">{getPrimaryRole(user)}</p>
            </div>
            <div className="rounded-lg border border-border/60 bg-muted/20 p-4">
              <p className="text-xs text-muted-foreground uppercase">Member since</p>
              <p className="mt-1 font-medium">{memberSince}</p>
            </div>
            <div className="rounded-lg border border-border/60 bg-muted/20 p-4">
              <p className="text-xs text-muted-foreground uppercase">Username</p>
              <p className="mt-1 font-medium">{user.username}</p>
            </div>
            <div className="rounded-lg border border-border/60 bg-muted/20 p-4">
              <p className="text-xs text-muted-foreground uppercase">Status</p>
              <p className="mt-1 font-medium">{user.enabled ? "Active" : "Disabled"}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
