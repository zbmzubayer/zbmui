"use client";

import { useState } from "react";

import type { DropdownProps } from "@daypicker/react";

import { Calendar } from "@/registry/default/ui/calendar";
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from "@/registry/default/ui/combobox";

function CalendarComboboxDropdown({
  options = [],
  value,
  onChange,
  disabled,
  "aria-label": ariaLabel,
}: DropdownProps) {
  const selected = options.find((item) => item.value === value);

  return (
    <Combobox
      autoHighlight
      items={options}
      value={selected}
      disabled={disabled}
      onValueChange={(next) => {
        if (!next || !onChange) {
          return;
        }
        onChange({
          target: { value: next.value.toString() },
        } as React.ChangeEvent<HTMLSelectElement>);
      }}
    >
      <ComboboxInput
        aria-label={ariaLabel}
        inputGroupProps={{ className: "w-20" }}
        onFocus={(e) => e.currentTarget.select()}
      />
      <ComboboxPopup className="w-auto">
        <ComboboxEmpty>No results.</ComboboxEmpty>
        <ComboboxList>
          {(item: (typeof options)[number]) => (
            <ComboboxItem key={item.value} value={item} disabled={item.disabled} className="gap-1">
              {item.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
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
        components={{ Dropdown: CalendarComboboxDropdown }}
      />
      <p className="text-muted-foreground text-sm">
        {date
          ? date.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" })
          : "No date selected"}
      </p>
    </div>
  );
}
