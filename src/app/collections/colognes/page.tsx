import type { Metadata } from "next";

import { ColognesCollection } from "@/features/colognes/components/colognes-collection";

export const metadata: Metadata = {
  title: "Cologne",
  description: "Browse the family cologne collection.",
};

export default function ColognesPage() {
  return <ColognesCollection />;
}
