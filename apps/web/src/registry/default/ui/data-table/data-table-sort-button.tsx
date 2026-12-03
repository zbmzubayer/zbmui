"use client";

import type { VariantProps } from "class-variance-authority";

import { IconSelector, IconSortAscending, IconSortDescending } from "@tabler/icons-react";

import { cn } from "@/lib/cn";
import { useHeaderContext } from "@/registry/default/hooks/use-data-table";
import { buttonVariants } from "@/registry/default/ui/button";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@/registry/default/ui/tooltip";

export function DataTableSortButton({
  children,
  className,
  size,
  variant = "ghost",
  ...props
}: Omit<React.ComponentProps<typeof TooltipTrigger>, "onClick"> &
  VariantProps<typeof buttonVariants>) {
  const header = useHeaderContext();

  return header.column.getCanSort() ? (
    <Tooltip>
      <TooltipTrigger
        className={cn(buttonVariants({ size, variant }), "w-fit", className)}
        onClick={header.column.getToggleSortingHandler()}
        {...props}
      >
        {children}
        {
          {
            false: <IconSelector />,
            asc: <IconSortAscending />,
            desc: <IconSortDescending />,
          }[(header.column.getIsSorted() as string) ?? "default"]
        }
      </TooltipTrigger>
      <TooltipPopup arrow={false}>
        {header.column.getNextSortingOrder() === "asc"
          ? "Sort ascending"
          : header.column.getNextSortingOrder() === "desc"
            ? "Sort descending"
            : "Clear sort"}
      </TooltipPopup>
    </Tooltip>
  ) : (
    children
  );
}
