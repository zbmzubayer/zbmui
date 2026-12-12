"use client";

import { useState } from "react";

import { Calendar } from "@/registry/default/ui/calendar";

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
}

function addDays(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
}

// Booked dates are relative to today so they always appear around the current month.
// They are registered as a custom "booked" modifier (see the DayPicker custom
// modifiers guide) so they can be styled via modifiersClassNames, and are
// disabled so they cannot be selected.
const bookedDates = [
  addDays(-9),
  addDays(-6),
  addDays(-2),
  addDays(3),
  addDays(5),
  addDays(9),
  addDays(13),
  { from: addDays(17), to: addDays(19) },
];

export function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        disabled={bookedDates}
        modifiers={{ booked: bookedDates }}
        modifiersClassNames={{
          booked: "text-danger [&>button]:text-danger",
        }}
      />
      <p className="text-muted-foreground text-sm">
        {date ? formatDate(date) : "No date selected"}
      </p>
      <CalendarDisabledModifier />
    </div>
  );
}

function CalendarDisabledModifier() {
  return <Calendar mode="range" disabled={{ dayOfWeek: [0, 6] }} />;
}
