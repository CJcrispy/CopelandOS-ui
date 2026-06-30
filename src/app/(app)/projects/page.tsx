import type { Metadata } from "next";

import { ProjectsDashboard } from "@/features/projects";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return <ProjectsDashboard />;
}
