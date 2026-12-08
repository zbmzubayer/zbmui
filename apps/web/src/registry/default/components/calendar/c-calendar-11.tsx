"use client";

import { useState } from "react";

import type { DateRange } from "@daypicker/react";

import { Button } from "@/registry/default/ui/button";
import { Calendar } from "@/registry/default/ui/calendar";

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
}

function addDays(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
}

const singlePresets = [
  { label: "Today", getValue: () => addDays(0) },
  { label: "Tomorrow", getValue: () => addDays(1) },
  { label: "In 3 days", getValue: () => addDays(3) },
  { label: "In a week", getValue: () => addDays(7) },
  { label: "In 2 weeks", getValue: () => addDays(14) },
];

const rangePresets = [
  { label: "Today", getValue: () => ({ from: addDays(0), to: addDays(0) }) },
  { label: "Last 7 days", getValue: () => ({ from: addDays(-6), to: addDays(0) }) },
  { label: "Last 30 days", getValue: () => ({ from: addDays(-29), to: addDays(0) }) },
  {
    label: "This month",
    getValue: () => {
      const now = new Date();
      return {
        from: new Date(now.getFullYear(), now.getMonth(), 1),
        to: new Date(now.getFullYear(), now.getMonth() + 1, 0),
      };
    },
  },
  {
    label: "Last month",
    getValue: () => {
      const now = new Date();
      return {
        from: new Date(now.getFullYear(), now.getMonth() - 1, 1),
        to: new Date(now.getFullYear(), now.getMonth(), 0),
      };
    },
  },
];

function isSameDay(a: Date, b: Date) {
  return a.toDateString() === b.toDateString();
}

export function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [month, setMonth] = useState<Date>(new Date());
  const [range, setRange] = useState<DateRange | undefined>(rangePresets[1].getValue());
  const [rangeMonth, setRangeMonth] = useState<Date>(addDays(-6));

  return (
    <div className="flex flex-col items-center gap-10 md:items-start">
      <div className="flex flex-col items-center gap-3">
        <div className="flex gap-2 rounded-xl border p-2 max-sm:flex-col">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            month={month}
            onMonthChange={setMonth}
          />
          <div aria-hidden="true" className="shrink-0 bg-border max-sm:h-px sm:w-px" />
          <div className="flex flex-wrap gap-1.5 sm:w-28 sm:flex-col">
            {singlePresets.map((preset) => {
              const value = preset.getValue();
              return (
                <Button
                  key={preset.label}
                  variant={date && isSameDay(date, value) ? "secondary" : "outline"}
                  size="sm"
                  className="sm:justify-start"
                  onClick={() => {
                    setDate(value);
                    setMonth(value);
                  }}
                >
                  {preset.label}
                </Button>
              );
            })}
          </div>
        </div>
        <p className="text-muted-foreground text-sm">
          {date ? formatDate(date) : "No date selected"}
        </p>
      </div>

      <div className="flex flex-col items-center gap-3">
        <div className="flex gap-2 rounded-xl border p-2 max-sm:flex-col">
          <Calendar
            mode="range"
            selected={range}
            onSelect={setRange}
            month={rangeMonth}
            onMonthChange={setRangeMonth}
          />
          <div aria-hidden="true" className="shrink-0 bg-border max-sm:h-px sm:w-px" />
          <div className="flex flex-wrap gap-1.5 sm:w-28 sm:flex-col">
            {rangePresets.map((preset) => {
              const value = preset.getValue();
              const active =
                range?.from &&
                range.to &&
                isSameDay(range.from, value.from) &&
                isSameDay(range.to, value.to);
              return (
                <Button
                  key={preset.label}
                  variant={active ? "secondary" : "outline"}
                  size="sm"
                  className="sm:justify-start"
                  onClick={() => {
                    setRange(value);
                    setRangeMonth(value.from);
                  }}
                >
                  {preset.label}
                </Button>
              );
            })}
          </div>
        </div>
        <p className="text-center text-muted-foreground text-sm">
          {range?.from
            ? range.to
              ? `${formatDate(range.from)} – ${formatDate(range.to)}`
              : formatDate(range.from)
            : "No range selected"}
        </p>
      </div>
    </div>
  );
}
