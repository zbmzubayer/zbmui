"use client";

import { useEffect, useRef, useState } from "react";

import type { DateRange, DayButtonProps } from "@daypicker/react";

import { cn } from "@/lib/cn";
import { Calendar } from "@/registry/default/ui/calendar";

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
}

function PriceDayButton({ children, className, day, modifiers, ...props }: DayButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);

  const isWeekend = day.date.getDay() === 0 || day.date.getDay() === 6;

  return (
    <button {...props} ref={ref} className={cn(className, "flex-col gap-1")}>
      {children}
      {!day.outside && (
        <span
          className={cn(
            "text-xs tabular-nums",
            modifiers.selected && !modifiers.range_middle
              ? "text-primary-foreground/70"
              : "text-muted-foreground"
          )}
        >
          {isWeekend ? "$120" : "$100"}
        </span>
      )}
    </button>
  );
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
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        className="rounded-xl border p-2 [--cell-size:--spacing(10)] md:[--cell-size:--spacing(12)]"
        components={{ DayButton: PriceDayButton }}
      />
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
