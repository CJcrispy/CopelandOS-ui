"use client";

import { ProtectedRoute } from "@/features/auth/components/protected-route";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getApiErrorMessage } from "@/shared/api/errors";
import { useUsers } from "@/shared/api/hooks/use-users";
import { getPrimaryRole } from "@/shared/types/user";
import { PageHeader } from "@/shared/components/page-header";
import { UserAvatar } from "@/shared/components/user-avatar";
import { LoadingSpinner } from "@/shared/components/loading-spinner";

export default function UsersPage() {
  return (
    <ProtectedRoute requiredRole="OWNER">
      <UsersPageContent />
    </ProtectedRoute>
  );
}

function UsersPageContent() {
  const { data, isLoading, error } = useUsers({ page: 0, size: 50, sort: ["username,asc"] });
  const users = data?.content ?? [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        description="Manage household members and access levels."
      />

      <Card className="border-border/60">
        <CardHeader>
          <CardTitle className="text-base">Household members</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoading ? (
            <div className="flex justify-center py-8">
              <LoadingSpinner />
            </div>
          ) : error ? (
            <p className="text-sm text-destructive">{getApiErrorMessage(error)}</p>
          ) : users.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No users found.
            </p>
          ) : (
            users.map((member) => (
              <div
                key={member.id}
                className="flex flex-col gap-3 rounded-lg border border-border/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <UserAvatar user={member} />
                  <div>
                    <p className="font-medium">{member.displayName}</p>
                    <p className="text-sm text-muted-foreground">{member.email}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  <Badge variant={getPrimaryRole(member) === "OWNER" ? "default" : "secondary"}>
                    {getPrimaryRole(member)}
                  </Badge>
                  <Badge variant="outline">{member.enabled ? "Active" : "Disabled"}</Badge>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
