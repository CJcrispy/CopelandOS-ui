import type { Metadata } from "next";

import { CurrentReading } from "@/features/dashboard/components/current-reading";
import { FavoriteRecipes } from "@/features/dashboard/components/favorite-recipes";
import { RecentlyAddedBooks } from "@/features/dashboard/components/recently-added-books";
import { RecentlyAddedGames } from "@/features/dashboard/components/recently-added-games";
import { UpcomingCalendarEvents } from "@/features/dashboard/components/upcoming-events";
import { WelcomeCard } from "@/features/dashboard/components/welcome-card";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <WelcomeCard />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <RecentlyAddedBooks />
          <RecentlyAddedGames />
        </div>

        <div className="space-y-6">
          <CurrentReading />
          <UpcomingCalendarEvents />
          <FavoriteRecipes />
        </div>
      </div>
    </div>
  );
}
