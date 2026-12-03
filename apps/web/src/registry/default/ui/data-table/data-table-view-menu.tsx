"use client";

import type { VariantProps } from "class-variance-authority";

import { IconLayoutColumns } from "@tabler/icons-react";

import { cn } from "@/lib/cn";
import { useTableContext } from "@/registry/default/hooks/use-data-table";
import { buttonVariants } from "@/registry/default/ui/button";
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from "@/registry/default/ui/menu";

export function DataTableViewMenu({
  children,
  className,
  size,
  variant = "outline",
  popupProps,
  ...props
}: React.ComponentProps<typeof MenuTrigger> &
  VariantProps<typeof buttonVariants> & {
    popupProps?: React.ComponentProps<typeof MenuPopup>;
  }) {
  const table = useTableContext();

  return (
    <Menu>
      <MenuTrigger className={cn(buttonVariants({ size, variant }), className)} {...props}>
        {children ?? (
          <>
            <IconLayoutColumns /> View
          </>
        )}
      </MenuTrigger>
      <MenuPopup positionerProps={{ align: "end" }} {...popupProps}>
        <MenuGroup>
          <MenuGroupLabel>Toggle visible columns</MenuGroupLabel>
          <MenuSeparator />
          <MenuCheckboxItem
            checked={table.getIsAllColumnsVisible()}
            onCheckedChange={(checked) => table.toggleAllColumnsVisible(checked)}
          >
            Toggle All
          </MenuCheckboxItem>
          {table
            .getAllLeafColumns()
            .filter((c) => c.getCanHide())
            .map((column) => (
              <MenuCheckboxItem
                key={column.id}
                className="capitalize"
                checked={column.getIsVisible()}
                onCheckedChange={(checked) => column.toggleVisibility(checked)}
              >
                {column.id}
              </MenuCheckboxItem>
            ))}
        </MenuGroup>
      </MenuPopup>
    </Menu>
  );
}
