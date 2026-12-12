"use client";

import { useState } from "react";

import { IconClock } from "@tabler/icons-react";

import { Calendar } from "@/registry/default/ui/calendar";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/default/ui/input-group";
import { Label } from "@/registry/default/ui/label";

type TimeRange = {
  startTime: string;
  endTime: string;
};

// input[type="time"] uses a local HH:MM value; toISOString() would shift the time in some timezones.
function toTimeInputValue(date: Date) {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function normalizeTimeValue(value: string): string | null {
  return /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(value) ? value.slice(0, 5) : null;
}

function getInitialTimeRange(): TimeRange {
  const start = new Date();
  const end = new Date(start);
  end.setHours(end.getHours() + 1);
  return {
    startTime: toTimeInputValue(start),
    // Keep the end on the same day instead of wrapping past midnight.
    endTime: end.getDate() === start.getDate() ? toTimeInputValue(end) : "23:59",
  };
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
}

function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date();
  date.setHours(hours ?? 0, minutes ?? 0, 0, 0);
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

export function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [timeRange, setTimeRange] = useState<TimeRange>(getInitialTimeRange);
  const { startTime, endTime } = timeRange;

  function handleStartTimeChange(value: string) {
    const nextStartTime = normalizeTimeValue(value);
    if (!nextStartTime) {
      return;
    }
    setTimeRange((prev) => ({
      startTime: nextStartTime,
      endTime: prev.endTime < nextStartTime ? nextStartTime : prev.endTime,
    }));
  }

  function handleEndTimeChange(value: string) {
    const nextEndTime = normalizeTimeValue(value);
    if (!nextEndTime) {
      return;
    }
    setTimeRange((prev) => ({
      startTime: prev.startTime > nextEndTime ? nextEndTime : prev.startTime,
      endTime: nextEndTime,
    }));
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-col gap-2 rounded-xl border p-2">
        <Calendar mode="single" selected={date} onSelect={setDate} />
        <div aria-hidden="true" className="h-px shrink-0 bg-border" />
        <div className="flex flex-col gap-2 px-1 pb-1">
          <div className="flex items-center gap-2">
            <Label htmlFor="start-time" className="w-20 shrink-0">
              Start time
            </Label>
            <InputGroup className="min-w-0 flex-1">
              <InputGroupInput
                id="start-time"
                type="time"
                value={startTime}
                max={endTime}
                disabled={!date}
                onChange={(event) => handleStartTimeChange(event.target.value)}
                className="[&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
              />
              <InputGroupAddon align="inline-end">
                <IconClock aria-hidden="true" />
              </InputGroupAddon>
            </InputGroup>
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="end-time" className="w-20 shrink-0">
              End time
            </Label>
            <InputGroup className="min-w-0 flex-1">
              <InputGroupInput
                id="end-time"
                type="time"
                value={endTime}
                min={startTime}
                disabled={!date}
                onChange={(event) => handleEndTimeChange(event.target.value)}
                className="[&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
              />
              <InputGroupAddon align="inline-end">
                <IconClock aria-hidden="true" />
              </InputGroupAddon>
            </InputGroup>
          </div>
        </div>
      </div>
      <p className="text-center text-muted-foreground text-sm">
        {date
          ? `${formatDate(date)}, ${formatTime(startTime)} – ${formatTime(endTime)}`
          : "No date selected"}
      </p>
    </div>
  );
}
