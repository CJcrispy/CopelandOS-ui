import type { Metadata } from "next";

import { CollectionsHub } from "@/features/collections/components/collections-hub";

export const metadata: Metadata = {
  title: "Collections",
  description: "Browse books, games, and recipes from the Copeland family.",
};

export default function CollectionsHubPage() {
  return <CollectionsHub />;
}
