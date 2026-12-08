"use client";

import { useState } from "react";

import type { DateRange } from "@daypicker/react";

import { Calendar } from "@/registry/default/ui/calendar";

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
}

export function CalendarDemo() {
  const [range, setRange] = useState<DateRange | undefined>(() => {
    const from = new Date();
    const to = new Date(from);
    to.setDate(to.getDate() + 7);
    return { from, to };
  });

  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar mode="range" selected={range} onSelect={setRange} />
      <p className="text-center text-muted-foreground text-sm">
        {range?.from
          ? range.to
            ? `${formatDate(range.from)} – ${formatDate(range.to)}`
            : formatDate(range.from)
          : "No range selected"}
      </p>
    </div>
  );
}
