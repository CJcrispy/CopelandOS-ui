"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function CalendarView() {
  return (
    <Card className="border-border/60">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Family calendar</CardTitle>
        <CardDescription>
          Event scheduling is not yet available. The calendar will connect to the backend when the
          events API is released.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4 [&_.fc]:--fc-border-color:var(--border) [&_.fc-button-primary]:bg-primary [&_.fc-button-primary]:border-primary [&_.fc-theme-standard_td]:border-border/60 [&_.fc-theme-standard_th]:border-border/60">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,listWeek",
          }}
          height="auto"
          events={[]}
          editable={false}
          selectable={false}
          noEventsContent="No events yet — calendar integration coming soon."
        />
      </CardContent>
    </Card>
  );
}
