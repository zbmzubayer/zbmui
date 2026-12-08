"use client";

import { useState } from "react";

import type { DropdownProps } from "@daypicker/react";

import { Calendar } from "@/registry/default/ui/calendar";
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select";

function CalendarSelectDropdown({
  options = [],
  value,
  onChange,
  disabled,
  "aria-label": ariaLabel,
}: DropdownProps) {
  return (
    <Select
      items={options}
      value={typeof value === "number" ? value : null}
      disabled={disabled}
      onValueChange={(next) => {
        if (next === null || !onChange) {
          return;
        }
        onChange({
          target: { value: String(next) },
        } as React.ChangeEvent<HTMLSelectElement>);
      }}
    >
      <SelectTrigger aria-label={ariaLabel} className="w-auto">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup className="max-h-87">
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  );
}

export function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar
        selected={date}
        onSelect={setDate}
        captionLayout="dropdown"
        components={{ Dropdown: CalendarSelectDropdown }}
      />
      <p className="text-muted-foreground text-sm">
        {date
          ? date.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" })
          : "No date selected"}
      </p>
    </div>
  );
}
