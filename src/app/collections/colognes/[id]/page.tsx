import type { Metadata } from "next";

import { CologneDetailView } from "@/features/colognes/components/cologne-detail-view";

export const metadata: Metadata = {
  title: "Cologne Details",
};

interface CologneDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function CologneDetailPage({ params }: CologneDetailPageProps) {
  const { id } = await params;
  return <CologneDetailView cologneId={id} />;
}
