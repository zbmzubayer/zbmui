"use client";

import { IconX } from "@tabler/icons-react";

import { useTableContext } from "@/registry/default/hooks/use-data-table";
import { Button } from "@/registry/default/ui/button";

export function DataTableFilterReset(props: Omit<React.ComponentProps<typeof Button>, "onClick">) {
  const table = useTableContext();

  return (
    table.atoms.columnFilters.get().length > 0 && (
      <Button variant="ghost" onClick={() => table.resetColumnFilters()} {...props}>
        Reset
        <IconX />
      </Button>
    )
  );
}
