"use client";

import type { ColumnDef } from "@tanstack/react-table";

import type { DataTableFeatures } from "@/registry/default/hooks/use-data-table";
import { Badge } from "@/registry/default/ui/badge";
import { Checkbox } from "@/registry/default/ui/checkbox";
import { DataTableSortButton } from "@/registry/default/ui/data-table/data-table-sort-button";

import type { Task, TaskStatus } from "./data";

const statusColors: Record<TaskStatus, string> = {
  Todo: "bg-muted-foreground/64",
  "In Progress": "bg-amber-500",
  Done: "bg-emerald-500",
  Cancelled: "bg-red-500",
  Closed: "bg-sky-500",
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export const taskColumns: ColumnDef<DataTableFeatures, Task>[] = [
  {
    id: "select",
    cell: ({ row }) => (
      <Checkbox
        aria-label="Select row"
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
      />
    ),
    header: ({ table }) => {
      const isAllSelected = table.getIsAllPageRowsSelected();
      const isSomeSelected = table.getIsSomePageRowsSelected();
      return (
        <Checkbox
          aria-label="Select all"
          checked={isAllSelected}
          indeterminate={isSomeSelected && !isAllSelected}
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        />
      );
    },
    enableHiding: false,
  },
  {
    accessorKey: "title",
    header: () => <DataTableSortButton>Title</DataTableSortButton>,
    cell: ({ row }) => <div className="max-w-80 truncate">{row.getValue("title")}</div>,
  },
  {
    accessorKey: "tags",
    header: "Tags",
    cell: ({ row }) => (
      <div className="flex flex-wrap gap-1">
        {row.getValue<Task["tags"]>("tags").map((tag) => (
          <Badge key={tag} variant="outline" className="capitalize">
            {tag}
          </Badge>
        ))}
      </div>
    ),
    enableSorting: false,
    // Count each tag separately in the faceted filter instead of the whole array.
    getUniqueValues: (task) => task.tags,
    // Cells hold an array, so match rows that have any of the selected tags.
    filterFn: "arrIncludesSome",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue<TaskStatus>("status");
      return (
        <Badge variant="outline">
          <span aria-hidden="true" className={`size-1.5 rounded-full ${statusColors[status]}`} />
          {status}
        </Badge>
      );
    },
    filterFn: "arrHas",
    meta: {
      filterOptions: (Object.keys(statusColors) as TaskStatus[]).map((value) => ({
        label: value,
        value,
      })),
    },
  },
  {
    accessorKey: "createdAt",
    header: () => <DataTableSortButton>Created</DataTableSortButton>,
    cell: ({ row }) => dateFormatter.format(row.getValue<Date>("createdAt")),
  },
];
