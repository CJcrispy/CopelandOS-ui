import type { Metadata } from "next";

import { GameDetailView } from "@/features/games/components/game-detail-view";

export const metadata: Metadata = {
  title: "Game Details",
};

interface GameDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function GameDetailPage({ params }: GameDetailPageProps) {
  const { id } = await params;
  return <GameDetailView gameId={id} />;
}
