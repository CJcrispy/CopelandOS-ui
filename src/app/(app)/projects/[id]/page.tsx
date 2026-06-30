import type { Metadata } from "next";

import { ProjectDetailView } from "@/features/projects";

export const metadata: Metadata = {
  title: "Project Details",
};

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  return <ProjectDetailView projectId={id} />;
}
