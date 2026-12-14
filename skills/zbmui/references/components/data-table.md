# Data Table

A composable table built on TanStack Table with sorting, filtering, pagination, row selection, and column visibility.

## Install

```bash
npx @zbmui/cli@latest add data-table --yes --cwd "<app-root>"
```

Installs `@tanstack/react-table` and the `use-data-table` hook. Optional parts need `button`, `tooltip`, `badge`, `command`, `popover`, `separator`, `menu`, `pagination`, `select`, `input`, and `table`; the CLI resolves them as dependencies.

## Import

```tsx
import { DataTable } from "@/components/ui/data-table/data-table";
import { DataTableFacetedFilter } from "@/components/ui/data-table/data-table-faceted-filter";
import { DataTableFilterReset } from "@/components/ui/data-table/data-table-filter-reset";
import { DataTablePagination } from "@/components/ui/data-table/data-table-pagination";
import { DataTableProvider } from "@/components/ui/data-table/data-table-provider";
import { DataTableSortButton } from "@/components/ui/data-table/data-table-sort-button";
import { DataTableViewMenu } from "@/components/ui/data-table/data-table-view-menu";
import type { DataTableFeatures } from "@/hooks/use-data-table";
```

## Anatomy

- `DataTableProvider` — creates the table instance from `columns` and `data`
- `DataTable` — renders header, body, and footer; accepts `Table` props such as `variant`
- `DataTableSortButton` — sortable header toggle, used inside a column `header`
- `DataTableFacetedFilter` — searchable multi-select filter popover
- `DataTableFilterField` — header filter control (`text`, `range`, `select`, `multi-select`)
- `DataTableFilterReset` — reset button, visible only while a filter is active
- `DataTableViewMenu` — column visibility menu
- `DataTablePagination` — selected count, page size, and first/previous/next/last buttons

## Example

```tsx
const columns: ColumnDef<DataTableFeatures, Task>[] = [
  { accessorKey: "title", header: () => <DataTableSortButton>Title</DataTableSortButton> },
  { accessorKey: "status", header: "Status", filterFn: "arrHas" },
];

<DataTableProvider columns={columns} data={data} getRowId={(row) => row.id}>
  <div className="flex items-center gap-2">
    <DataTableFacetedFilter columnId="status" title="Status" options={statusOptions} />
    <DataTableFilterReset />
    <DataTableViewMenu className="ml-auto" />
  </div>
  <DataTable variant="card" />
  <DataTablePagination />
</DataTableProvider>;
```

Header filters through column `meta`:

```tsx
{ accessorKey: "estimatedHour", filterFn: "inNumberRange", meta: { filterVariant: "range" } }
```

## Options

- `DataTableProvider`: `columns`, `data`, `getRowId`, `initialState` (default sorting, page size, `columnVisibility`).
- `DataTable`: `emptyMessage` (default "No results."), `footer` (custom footer rows; overrides column footers).
- Column `meta`: `align` (`left`, `center`, `right`), `footerColSpan`, `filterVariant`, `filterOptions`.
- Recommended `filterFn` per `filterVariant`: `text` → `includesString`, `range` → `inNumberRange`, `select` → `equalsString`, `multi-select` → `arrHas`.
- Faceted filters store arrays: use `filterFn: "arrHas"`, or `"arrIncludesSome"` for array-valued cells (also set `getUniqueValues`).
- `enableSorting: false` and `enableHiding: false` on a column disable sorting and hiding.
- Row selection needs a column with checkboxes calling `row.toggleSelected` and `table.toggleAllPageRowsSelected`.
- Features and defaults live in `hooks/use-data-table.ts` (`createTableHook`); edit there to add features.

## Accessibility

- Give selection checkboxes an `aria-label` ("Select all", "Select row").
- Sort buttons expose a tooltip with the next direction; keep header text meaningful.

## Pitfalls

- Define `columns` outside the component or memoize them; unstable references reset table state.
- Pass `getRowId` when rows have unique ids, or selection can stick to the wrong row after sorting or filtering.
- Type columns with `DataTableFeatures`, not the default TanStack feature set.
- `DataTableSortButton` must be used inside a column `header`.
- `initialState` applies once on mount; it is not controlled state.
- Use plain `Table` when no sorting, filtering, or pagination is needed.

## References

- [ZBM UI documentation](https://ui.zubayer.dev/docs/components/data-table)
- [TanStack Table](https://tanstack.com/table)
