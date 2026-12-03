import { IconFilter2 } from "@tabler/icons-react";

import { taskColumns } from "@/registry/default/blocks/data-table/b-data-table-1/columns";
import { tasks } from "@/registry/default/blocks/data-table/b-data-table-1/data";
import { DataTable } from "@/registry/default/ui/data-table/data-table";
import {
  DataTableFacetedFilter,
  type FilterField,
} from "@/registry/default/ui/data-table/data-table-faceted-filter";
import { DataTableFilterReset } from "@/registry/default/ui/data-table/data-table-filter-reset";
import { DataTablePagination } from "@/registry/default/ui/data-table/data-table-pagination";
import { DataTableProvider } from "@/registry/default/ui/data-table/data-table-provider";
import { DataTableViewMenu } from "@/registry/default/ui/data-table/data-table-view-menu";

const filterFields: FilterField[] = [
  {
    columnId: "tags",
    title: "Tags",
    options: ["feature", "bug", "enhancement", "documentation"].map((v) => ({
      label: <span className="capitalize">{v}</span>,
      value: v,
    })),
  },
  {
    columnId: "status",
    title: "Status",
    options: ["Todo", "In Progress", "Done", "Cancelled", "Closed"].map((v) => ({
      label: v,
      value: v,
    })),
  },
  {
    columnId: "priority",
    title: "Priority",
    options: ["Low", "Medium", "High", "Urgent"].map((v) => ({ label: v, value: v })),
  },
];

export function DataTableDemo() {
  return (
    <div>
      <DataTableProvider columns={taskColumns} data={tasks}>
        <div className="mb-2 flex items-center gap-2">
          {filterFields.map((f) => (
            <DataTableFacetedFilter
              icon={<IconFilter2 />}
              key={f.columnId}
              columnId={f.columnId}
              options={f.options}
              title={f.title}
            />
          ))}
          <DataTableFilterReset />
          <DataTableViewMenu className="ml-auto" />
        </div>
        <div className="rounded-2xl border p-1">
          <DataTable variant="card" />
        </div>
        <DataTablePagination className="mt-2" />
      </DataTableProvider>
    </div>
  );
}
