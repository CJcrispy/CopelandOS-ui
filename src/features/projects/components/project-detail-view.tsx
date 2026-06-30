"use client";

import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectHeader } from "@/features/projects/components/project-header";
import { ProjectSidebar } from "@/features/projects/components/project-sidebar";
import { TaskBoard } from "@/features/projects/components/task-board";
import { LabelChip } from "@/features/projects/components/label-chip";
import { getApiErrorMessage } from "@/shared/api/errors";
import {
  useProject,
  useProjectLabelMutations,
  useProjectTasks,
  useUpdateProject,
} from "@/shared/api/hooks/use-projects";
import { FadeIn } from "@/shared/components/motion";
import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { ROUTES } from "@/shared/constants/routes";

interface ProjectDetailViewProps {
  projectId: string;
}

export function ProjectDetailView({ projectId }: ProjectDetailViewProps) {
  const { data: project, isLoading, error } = useProject(projectId);
  const { data: tasks = [] } = useProjectTasks(projectId);
  const updateProject = useUpdateProject();
  const labels = useProjectLabelMutations(projectId);
  const [labelName, setLabelName] = useState("");
  const [labelError, setLabelError] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="flex justify-center py-24">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <p className="text-sm text-destructive">
        {getApiErrorMessage(error, "Project not found.")}
      </p>
    );
  }

  const handleToggleFavorite = async () => {
    await updateProject.mutateAsync({
      id: project.id,
      body: { favorite: !project.favorite },
    });
  };

  return (
    <div className="space-y-6">
      <FadeIn>
        <ProjectHeader
          project={project}
          tasks={tasks}
          onToggleFavorite={handleToggleFavorite}
        />
      </FadeIn>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <FadeIn delay={0.05}>
            <Card className="border-border/60 bg-card/80">
              <CardHeader>
                <CardTitle className="text-lg">Task Board</CardTitle>
                <CardDescription>
                  Drag tasks between columns to update their status.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <TaskBoard projectId={project.id} />
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={0.08}>
            <Card className="border-border/60 bg-card/80">
              <CardHeader>
                <CardTitle className="text-lg">Labels</CardTitle>
                <CardDescription>Manage project labels via the labels endpoint.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.labels.map((label) => (
                    <LabelChip key={label} label={label} />
                  ))}
                </div>
                <form
                  className="flex flex-col gap-3 sm:flex-row sm:items-end"
                  onSubmit={async (event) => {
                    event.preventDefault();
                    setLabelError(null);
                    try {
                      await labels.add.mutateAsync({ name: labelName.trim() });
                      setLabelName("");
                    } catch (submitError) {
                      setLabelError(getApiErrorMessage(submitError));
                    }
                  }}
                >
                  <div className="space-y-2">
                    <Label htmlFor="project-label">Add label</Label>
                    <Input
                      id="project-label"
                      value={labelName}
                      onChange={(event) => setLabelName(event.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" size="sm" disabled={labels.add.isPending}>
                    Add label
                  </Button>
                </form>
                {labelError ? <p className="text-sm text-destructive">{labelError}</p> : null}
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={0.1}>
            <Card className="border-border/60 bg-card/80">
              <CardHeader>
                <CardTitle className="text-lg">Files</CardTitle>
                <CardDescription>Attachments and reference materials.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border border-dashed border-border/50 bg-muted/20 px-4 py-10 text-center">
                  <p className="text-sm font-medium text-muted-foreground">Coming Soon</p>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        <FadeIn delay={0.08}>
          <ProjectSidebar />
        </FadeIn>
      </div>

      <div className="flex justify-start border-t border-border/40 pt-4">
        <Button variant="outline" size="sm" render={<Link href={ROUTES.projects.root} />}>
          Return to board
        </Button>
      </div>
    </div>
  );
}
