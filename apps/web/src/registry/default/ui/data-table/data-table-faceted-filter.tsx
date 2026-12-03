"use client";

import type React from "react";

import { IconCheck } from "@tabler/icons-react";

import { cn } from "@/lib/cn";
import { useTableContext } from "@/registry/default/hooks/use-data-table";
import { Badge } from "@/registry/default/ui/badge";
import { Button } from "@/registry/default/ui/button";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from "@/registry/default/ui/command";
import { Popover, PopoverPopup, PopoverTrigger } from "@/registry/default/ui/popover";
import { Separator } from "@/registry/default/ui/separator";

export interface FilterField {
  columnId: string;
  title: React.ReactNode;
  icon?: React.ReactNode;
  options: {
    label: React.ReactNode;
    value: string | number;
    /**
     * Any node, e.g. `<IconCheck />`. It gets a default size and muted color; pass your own
     * `size-*` or `text-*` class on the node to override them.
     */
    icon?: React.ReactNode;
  }[];
}

export function DataTableFacetedFilter({ columnId, title, icon, options }: FilterField) {
  const table = useTableContext();
  const column = table.getColumn(columnId);
  const uniqueValues = column?.getFacetedUniqueValues();

  const selected = (column?.getFilterValue() as (string | number)[] | undefined) ?? [];

  const toggle = (value: string | number) => {
    const next = selected.includes(value)
      ? selected.filter((v) => v !== value)
      : [...selected, value];
    column?.setFilterValue(next.length ? next : undefined);
  };

  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        {icon}
        {title}
        {selected.length > 0 && (
          <>
            <Separator orientation="vertical" className="h-4" />
            <Badge variant="secondary" className="rounded-sm px-1 font-normal lg:hidden">
              {selected.length}
            </Badge>
            <div className="hidden space-x-1 lg:flex">
              {selected.length > 2 ? (
                <Badge className="rounded-sm px-1 font-normal" variant="secondary">
                  {selected.length} selected
                </Badge>
              ) : (
                options
                  .filter((option) => selected.includes(option.value))
                  .map((option) => (
                    <Badge
                      key={option.value}
                      variant="secondary"
                      className="rounded-sm px-1 font-normal"
                    >
                      {option.icon && (
                        <span className="inline-flex shrink-0 items-center [&_svg:not([class*='size-'])]:size-3.5">
                          {option.icon}
                        </span>
                      )}
                      {option.label}
                    </Badge>
                  ))
              )}
            </div>
          </>
        )}
      </PopoverTrigger>
      <PopoverPopup positionerProps={{ align: "start" }} className="overflow-hidden rounded-lg p-0">
        <Command items={options}>
          <div className="px-2 py-1">
            <CommandInput placeholder={`Search ${title}`} />
          </div>
          <CommandPanel className="border-t">
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandList>
              {(item: FilterField["options"][number]) => (
                <CommandItem key={item.value} onClick={() => toggle(item.value)} value={item.value}>
                  <div
                    className={cn(
                      "mr-2 inline-flex size-4 items-center justify-center rounded border border-primary",
                      selected.includes(item.value)
                        ? "bg-primary text-primary-foreground"
                        : "opacity-50 [&_svg]:invisible"
                    )}
                  >
                    <IconCheck className="size-4 text-primary-foreground" />
                  </div>
                  {item.icon && (
                    <span className="mr-2 inline-flex shrink-0 items-center text-muted-foreground [&_svg:not([class*='size-'])]:size-4">
                      {item.icon}
                    </span>
                  )}
                  <span>{item.label}</span>
                  <span className="ml-auto">{uniqueValues?.get(item.value) ?? 0}</span>
                </CommandItem>
              )}
            </CommandList>
          </CommandPanel>
          {selected.length > 0 && (
            <div className="border-t p-1">
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-center"
                onClick={() => column?.setFilterValue(undefined)}
              >
                Clear filter
              </Button>
            </div>
          )}
        </Command>
      </PopoverPopup>
    </Popover>
  );
}
