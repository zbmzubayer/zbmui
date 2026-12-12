"use client";

import { cva } from "class-variance-authority";

import { type ChevronProps, DayPicker, defaultDateLib } from "@daypicker/react";
import { IconChevronLeft, IconChevronRight, IconSelector } from "@tabler/icons-react";

import { cn } from "@/lib/cn";

export const calendarButtonVariants = cva(
  "relative flex size-(--cell-size) items-center justify-center rounded-lg text-foreground not-in-data-selected:hover:bg-accent disabled:pointer-events-none disabled:opacity-50 [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      size: {
        xs: "rounded-md [&_svg:not([class*='size-'])]:size-3",
        sm: "rounded-md [&_svg:not([class*='size-'])]:size-3.5",
        default: "",
        lg: "",
        xl: "[&_svg:not([class*='size-'])]:size-4.5",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

export function Calendar({
  className,
  classNames: {
    button_next,
    button_previous,
    caption_label,
    day,
    day_button,
    dropdown,
    dropdowns,
    dropdown_root,
    hidden,
    month,
    months,
    month_caption,
    nav,
    outside,
    range_start,
    range_middle,
    range_end,
    today,
    week_number,
    weekday,
    ...classNames
  } = {},
  components: userComponents,
  formatters,
  showOutsideDays = true,
  size = "default",
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  size?: "xs" | "sm" | "default" | "lg" | "xl";
}) {
  return (
    <DayPicker
      data-slot="calendar"
      className={cn(
        "w-fit text-sm [--cell-size:--spacing(8)]",
        size === "xs" && "text-xs [--cell-size:--spacing(6)]",
        size === "sm" && "text-[0.8125rem] [--cell-size:--spacing(7)]",
        size === "lg" && "[--cell-size:--spacing(9)]",
        size === "xl" && "text-base [--cell-size:--spacing(10)]",
        className
      )}
      classNames={{
        button_next: cn(
          calendarButtonVariants({ size }),
          "aria-disabled:pointer-events-none aria-disabled:opacity-50",
          button_next
        ),
        button_previous: cn(
          calendarButtonVariants({ size }),
          "aria-disabled:pointer-events-none aria-disabled:opacity-50",
          button_previous
        ),
        caption_label: cn("flex h-full items-center gap-2 font-medium", caption_label),
        day: cn("size-(--cell-size) py-px text-center", day),
        day_button: cn(
          calendarButtonVariants({ size }),
          "in-data-disabled:pointer-events-none in-[.range-middle]:rounded-none in-[.range-end:not(.range-start)]:rounded-s-none in-[.range-start:not(.range-end)]:rounded-e-none in-[.range-middle]:in-data-selected:bg-accent in-data-selected:bg-primary in-[.range-middle]:in-data-selected:text-foreground in-data-disabled:text-muted-foreground/90 in-data-outside:text-muted-foreground/80 in-data-selected:in-data-outside:text-primary-foreground in-data-selected:text-primary-foreground in-data-disabled:line-through outline-none in-[[data-selected]:not(.range-middle)]:transition-[border-radius,box-shadow] focus-visible:z-1 focus-visible:ring-3 focus-visible:ring-ring/50",
          day_button
        ),
        dropdown: cn("absolute inset-0 bg-popover opacity-0", dropdown),
        dropdown_root: cn(
          "relative h-8 rounded-lg border border-input px-[calc(--spacing(3)-1px)] shadow-xs/5 has-focus:border-ring has-focus:ring-3 has-focus:ring-ring/50 [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:-me-1",
          dropdown_root
        ),
        dropdowns: cn(
          "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-base sm:text-sm *:[span]:font-medium",
          dropdowns
        ),
        hidden: cn("invisible", hidden),
        month: cn("w-full", month),
        month_caption: cn(
          "relative z-2 mx-(--cell-size) mb-1 flex h-(--cell-size) items-center justify-center px-1",
          month_caption
        ),
        months: cn("relative flex flex-col gap-2 sm:flex-row", months),
        nav: cn("absolute top-0 z-1 flex w-full justify-between", nav),
        outside: cn(
          "text-muted-foreground/80 data-selected:bg-accent/50 data-selected:text-muted-foreground",
          outside
        ),
        range_end: cn("range-end", range_end),
        range_middle: cn("range-middle", range_middle),
        range_start: cn("range-start", range_start),
        today: cn(
          "*:after:pointer-events-none *:after:absolute *:after:start-1/2 *:after:bottom-1 *:after:z-1 *:after:size-0.75 *:after:-translate-x-1/2 *:after:rounded-full *:after:bg-primary [&[data-disabled]>*]:after:bg-foreground/30 [&[data-selected]:not(.range-middle)>*]:after:bg-background",
          today
        ),
        week_number: cn(
          "size-(--cell-size) font-medium text-muted-foreground text-xs",
          size === "xl" && "text-sm",
          week_number
        ),
        weekday: cn(
          "size-(--cell-size) font-medium text-muted-foreground text-xs",
          size === "xl" && "text-sm",
          weekday
        ),
        ...classNames,
      }}
      components={{
        Chevron: ({ className, orientation = "left", disabled: _, ...rest }: ChevronProps) => {
          if (orientation === "left") {
            return (
              <IconChevronLeft
                aria-hidden="true"
                {...rest}
                className={cn(
                  className,
                  (props.navLayout !== "around" || props.dir !== "rtl") && "rtl:rotate-180"
                )}
              />
            );
          }

          if (orientation === "right") {
            return (
              <IconChevronRight
                aria-hidden="true"
                {...rest}
                className={cn(
                  className,
                  (props.navLayout !== "around" || props.dir !== "rtl") && "rtl:rotate-180"
                )}
              />
            );
          }

          return <IconSelector aria-hidden="true" {...rest} className={className} />;
        },
        ...userComponents,
      }}
      mode="single"
      captionLayout="label"
      showOutsideDays={showOutsideDays}
      formatters={{
        formatMonthDropdown: (date, dateLib = defaultDateLib) => dateLib.format(date, "LLL"),
        ...formatters,
      }}
      {...props}
    />
  );
}
