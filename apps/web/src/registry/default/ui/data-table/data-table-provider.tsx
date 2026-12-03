"use client";

import type { AppTablePropsWithoutSelector, ColumnDef, RowData } from "@tanstack/react-table";

import { type DataTableFeatures, useAppTable } from "@/registry/default/hooks/use-data-table";

export interface DataTableProviderProps<TData extends RowData>
  extends AppTablePropsWithoutSelector {
  /** Column definitions created with `createAppColumnHelper<TData>()`. */
  columns: ReadonlyArray<ColumnDef<DataTableFeatures, TData>>;
  /** Rows to render. Must match the `TData` used to create `columns`. */
  data: ReadonlyArray<TData>;
  /**
   * Returns a stable, unique ID for a row. If omitted, TanStack Table falls
   * back to index-based IDs, which can cause row identity issues when data is
   * sorted, filtered, paginated, or selected.
   */
  getRowId?: (row: TData) => string;
  /**
   * Initial table state, applied once on mount. Use it to hide columns
   * (`{ columnVisibility: { email: false } }`), set default sorting, page size, etc.
   */
  initialState?: Parameters<typeof useAppTable>[0]["initialState"];
}
export function DataTableProvider<TData extends RowData>({
  columns,
  data,
  getRowId,
  initialState,
  ...props
}: DataTableProviderProps<TData>) {
  const table = useAppTable({ columns, data, getRowId, initialState });

  return <table.AppTable {...props} />;
}
