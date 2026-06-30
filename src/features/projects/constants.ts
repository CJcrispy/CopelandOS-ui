import {
  PROJECT_CATEGORY_OPTIONS,
  PROJECT_PRIORITY_OPTIONS,
  PROJECT_STATUS_OPTIONS,
  TASK_STATUS_OPTIONS,
} from "@/shared/api/enums";

export const PROJECT_STATUSES = PROJECT_STATUS_OPTIONS;
export const TASK_STATUSES = TASK_STATUS_OPTIONS;
export const PROJECT_CATEGORIES = PROJECT_CATEGORY_OPTIONS;
export const PROJECT_PRIORITIES = PROJECT_PRIORITY_OPTIONS;

export const PLACEHOLDER_SECTIONS = [
  { title: "Notes", description: "Rich project notes and documentation." },
  { title: "Attachments", description: "Files, images, and reference materials." },
  { title: "Activity", description: "Project history and change log." },
  { title: "Time Tracking", description: "Logged hours and session timers." },
  { title: "AI Summary", description: "Automated project insights and summaries." },
] as const;
