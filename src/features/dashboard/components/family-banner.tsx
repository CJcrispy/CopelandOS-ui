"use client";

import { useAuth } from "@/features/auth/context/auth-context";
import { FamilyScene } from "@/shared/components/family-scene";

export function FamilyBanner() {
  const { user } = useAuth();
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <header className="relative flex min-h-48 items-end overflow-hidden rounded-3xl sm:min-h-60">
      <FamilyScene />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent"
        aria-hidden="true"
      />
      <div className="relative p-5 text-white sm:p-8">
        <p className="eyebrow mb-2">The Copelands</p>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {greeting},{" "}
          <em className="font-medium">{user?.displayName?.split(" ")[0] ?? "there"}</em>
        </h1>
      </div>
    </header>
  );
}
