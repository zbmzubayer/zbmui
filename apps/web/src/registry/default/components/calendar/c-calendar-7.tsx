"use client";

import { useState } from "react";

import { Calendar } from "@/registry/default/ui/calendar";

export function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar selected={date} onSelect={setDate} numberOfMonths={2} />
      <p className="text-muted-foreground text-sm">
        {date
          ? date.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" })
          : "No date selected"}
      </p>
    </div>
  );
}
