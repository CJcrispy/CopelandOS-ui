import type { Metadata } from "next";

import { CalendarView } from "@/features/calendar/components/calendar-view";
import { PageHeader } from "@/shared/components/page-header";

export const metadata: Metadata = {
  title: "Calendar",
};

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Calendar"
        description="View upcoming events, reminders, and routines."
      />
      <CalendarView />
    </div>
  );
}
