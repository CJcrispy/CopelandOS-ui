import type { Metadata } from "next";

import { CollectionsHub } from "@/features/collections/components/collections-hub";

export const metadata: Metadata = {
  title: "Collections",
  description: "Browse books, games, recipes, and colognes from the Copeland family.",
};

export default function CollectionsHubPage() {
  return <CollectionsHub />;
}
