"use client";

import { ProtectedRoute } from "@/features/auth/components/protected-route";
import { DeveloperDashboard } from "@/features/developer/components/developer-dashboard";

export default function DeveloperPage() {
  return (
    <ProtectedRoute requiredRole="OWNER">
      <DeveloperDashboard />
    </ProtectedRoute>
  );
}
