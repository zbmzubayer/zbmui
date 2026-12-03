/**
 * Custom table hook setup using createTableHook
 *
 * This file creates a custom useAppTable hook with pre-bound components.
 * Features, row models, and default options are defined once here and shared across all tables.
 * Context hooks and a pre-bound createAppColumnHelper are also exported.
 */
import {
  columnFacetingFeature,
  columnFilteringFeature,
  columnVisibilityFeature,
  createFacetedMinMaxValues,
  createFacetedRowModel,
  createFacetedUniqueValues,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  createTableHook,
  filterFn_arrHas,
  filterFn_arrIncludesSome,
  filterFn_equalsString,
  filterFn_includesString,
  filterFn_inNumberRange,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_text,
  tableFeatures,
} from "@tanstack/react-table";

/** Metadata available on every column definition created for this table setup. */
export type DataTableColumnMeta = {
  /**
   * Horizontal alignment for this column's header, body, and footer cells.
   * `"left"` and `"right"` use logical start/end alignment, so they flip
   * automatically in RTL layouts. `"left"` is the default.
   */
  align?: "left" | "center" | "right";
  /**
   * Optional override for the number of visible columns this column's footer
   * cell spans. When omitted, the span is inferred from the next column that
   * defines its own footer. The value is clamped to the remaining visible
   * columns and can never cover another footer cell, so it stays correct when
   * columns are hidden.
   */
  footerColSpan?: number;
  /**
   * Which filter control `DataTableFilterField` renders for this column.
   * `"text"` is the default. `"multi-select"` stores an array, so pair it with
   * `filterFn: "arrHas"`.
   */
  filterVariant?: "text" | "range" | "select" | "multi-select";
  /**
   * Fixed options for the `"select"` and `"multi-select"` filter variants. When omitted,
   * options are derived from the column's values in the unfiltered data.
   */
  filterOptions?: { label: React.ReactNode; value: string | number }[];
};

/**
 * Create the custom table hook with all pre-bound components.
 * This exports:
 * - createAppColumnHelper: Create column definitions with TFeatures already bound
 * - useAppTable: Hook for creating tables with TFeatures baked in
 * - useTableContext: Access table instance in tableComponents
 * - useCellContext: Access cell instance in cellComponents
 * - useHeaderContext: Access header instance in headerComponents
 */
export const {
  appFeatures,
  createAppColumnHelper,
  useAppTable,
  useTableContext,
  useCellContext,
  useHeaderContext,
} = createTableHook({
  // Features are set once here and shared across all tables
  features: tableFeatures({
    columnFacetingFeature,
    columnFilteringFeature,
    columnVisibilityFeature,
    rowPaginationFeature,
    rowSelectionFeature,
    rowSortingFeature,
    sortedRowModel: createSortedRowModel(),
    filteredRowModel: createFilteredRowModel(),
    paginatedRowModel: createPaginatedRowModel(),
    facetedRowModel: createFacetedRowModel(),
    facetedMinMaxValues: createFacetedMinMaxValues(),
    facetedUniqueValues: createFacetedUniqueValues(),
    filterFns: {
      arrHas: filterFn_arrHas,
      arrIncludesSome: filterFn_arrIncludesSome,
      equalsString: filterFn_equalsString,
      includesString: filterFn_includesString,
      inNumberRange: filterFn_inNumberRange,
    },
    sortFns: {
      alphanumeric: sortFn_alphanumeric,
      text: sortFn_text,
    },
    columnMeta: {} as DataTableColumnMeta,
  }),

  // Add app-wide default table options here, e.g. `enableRowSelection: true`.
  // Avoid defaults that assume a specific row shape (such as `row.id`);
  // pass those per table instead.
});

/** The feature set shared by every table created with `useAppTable`. */
export type DataTableFeatures = typeof appFeatures;
