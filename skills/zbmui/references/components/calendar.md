# Calendar

A styled calendar for selecting single dates, multiple dates, or date ranges. It wraps `DayPicker` from `@daypicker/react`.

## Install

```bash
npx @zbmui/cli@latest add calendar --yes --cwd "<app-root>"
```

The registry item supplies `@daypicker/react`; do not install it manually.

## Import

```tsx
import { Calendar } from "@/components/ui/calendar";
```

`calendarButtonVariants` is also exported for building custom navigation or day buttons that match the calendar's cell styling.

## Anatomy

- `Calendar` — a client component (`"use client"`) that forwards all `DayPicker` props
- `calendarButtonVariants` — size variants for nav and day buttons
- Class-name slots and `components` overrides are configured through `DayPicker` props

## Example

```tsx
"use client";

import { useState } from "react";

import { Calendar } from "@/components/ui/calendar";

export function DatePicker() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return <Calendar mode="single" selected={date} onSelect={setDate} />;
}
```

Range selection:

```tsx
import type { DateRange } from "@daypicker/react";

const [range, setRange] = useState<DateRange | undefined>();

<Calendar mode="range" selected={range} onSelect={setRange} numberOfMonths={2} />;
```

Month and year dropdowns:

```tsx
<Calendar
  selected={date}
  onSelect={setDate}
  captionLayout="dropdown"
  startMonth={new Date(1930, 0)}
  endMonth={new Date(2030, 11)}
/>
```

Time zone:

```tsx
import { TZDate } from "@daypicker/react";

const [date, setDate] = useState<Date | undefined>(() => TZDate.tz("Asia/Dhaka"));

<Calendar mode="single" selected={date} onSelect={setDate} timeZone="Asia/Dhaka" />;
```

## Options

- `size` is `xs`, `sm`, `default`, `lg`, or `xl`. Default is `default`. It sets the `--cell-size` CSS variable, the text size, and the nav and day button size.
- `mode` is `single`, `multiple`, or `range`. The installed default is `single`.
- `showOutsideDays` defaults to `true`.
- `captionLayout` defaults to `label`. Use `dropdown` (or `dropdown-months`, `dropdown-years`) with `startMonth` and `endMonth` for month and year pickers.
- `components` is merged over the built-in `Chevron`. Pass `Dropdown` or `DayButton` to replace those parts (for example a `Select`-based dropdown or a day button with a price label).
- `formatters` is merged over the built-in month dropdown formatter (`LLL`).
- `classNames` entries are merged with the built-in slot classes through `cn`, so passing a slot class adds to the defaults.
- Custom cell size: override `[--cell-size:--spacing(12)]` through `className` instead of editing slot classes.
- `timeZone`, `disabled`, `numberOfMonths`, `weekStartsOn`, `navLayout`, and `dir` are standard `DayPicker` props.

The selected value type depends on `mode`: `Date | undefined` for `single`, `Date[] | undefined` for `multiple`, and `DateRange | undefined` for `range`. Verify the installed `@daypicker/react` version before relying on a prop.

## Accessibility

- Keep the month, year, weekday, and selected-day information visible.
- Ensure keyboard navigation reaches every enabled day.
- Do not remove disabled styling from unavailable dates.
- A custom `DayButton` must spread the received props, forward the `ref`, and focus itself when `modifiers.focused` is true, or keyboard navigation breaks.
- Custom dropdowns need an accessible name; pass through the `aria-label` the day picker supplies.

## Pitfalls

- Calendar is a date-selection primitive, not an anchored date-input component. Compose it with `Popover` and a trigger button (and an `Input` if typing is needed) for a date picker.
- A date and time picker is built by pairing `Calendar` with a separate time control; the calendar itself does not handle time.
- Controlled `selected` shape changes with `mode`; verify it before form integration.
- Preserve `showOutsideDays` unless there is a reason to change it, so month grids remain stable.
- Set `startMonth` and `endMonth` with dropdown caption layouts so the year list covers the range users need.
- Use `TZDate` from `@daypicker/react` together with `timeZone` so the selected date and the displayed month agree.
- Do not edit the `Chevron` component to change icons globally without checking RTL: the built-in one rotates in RTL layouts.

## References

- [ZBM UI documentation](https://ui.zubayer.dev/docs/components/calendar)
- Underlying package: `@daypicker/react`
