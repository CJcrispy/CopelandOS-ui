import type { Metadata } from "next";

import { GamesCollection } from "@/features/games/components/games-collection";

export const metadata: Metadata = {
  title: "Games",
  description: "Browse the family game collection.",
};

export default function GamesPage() {
  return <GamesCollection />;
}
