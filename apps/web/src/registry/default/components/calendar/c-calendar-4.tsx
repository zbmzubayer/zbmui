"use client";

import { useState } from "react";

import { Calendar } from "@/registry/default/ui/calendar";

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
}

export function CalendarDemo() {
  const [dates, setDates] = useState<Date[] | undefined>([new Date()]);

  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar mode="multiple" selected={dates} onSelect={setDates} />
      <p className="text-center text-muted-foreground text-sm">
        {dates?.length ? dates.map(formatDate).join(", ") : "No dates selected"}
      </p>
    </div>
  );
}
