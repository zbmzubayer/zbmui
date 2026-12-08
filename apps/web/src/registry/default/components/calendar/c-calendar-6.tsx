"use client";

import { useState } from "react";

import { TZDate } from "@daypicker/react";

import { Calendar } from "@/registry/default/ui/calendar";

const timeZone = "Asia/Dhaka";

export function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(() => TZDate.tz(timeZone));

  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar mode="single" selected={date} onSelect={setDate} timeZone={timeZone} />
      <p className="text-center text-muted-foreground text-sm">
        {date
          ? date.toLocaleDateString("en-US", {
              day: "numeric",
              month: "short",
              year: "numeric",
              timeZone,
            })
          : "No date selected"}
      </p>
    </div>
  );
}
