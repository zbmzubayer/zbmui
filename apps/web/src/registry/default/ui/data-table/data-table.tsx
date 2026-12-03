"use client";

import type React from "react";

import type { Header, RowData } from "@tanstack/react-table";

import { type DataTableFeatures, useTableContext } from "@/registry/default/hooks/use-data-table";
import { DataTableFilterField } from "@/registry/default/ui/data-table/data-table-filter-field";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/default/ui/table";

/**
 * Calculates a footer cell's span for the leaf footer row.
 *
 * By default, a footer cell spans up to the next visible column that defines
 * its own footer. For example, with footers on the first and last columns, the
 * first footer spans the columns before the last one. A footer with no
 * following footer cell spans only its own column.
 *
 * `footerColSpan` remains available as an optional override. It is treated as
 * a maximum and clamped so it can never exceed the remaining visible columns
 * or swallow a column that has its own footer.
 */
function getFooterColSpan<TData extends RowData>(
  headers: ReadonlyArray<Header<DataTableFeatures, TData>>,
  index: number
) {
  const header = headers[index];
  if (!header) {
    return 1;
  }

  const remainingColumns = headers.length - index;
  const nextFooterIndex = headers.findIndex(
    (candidate, candidateIndex) =>
      candidateIndex > index && candidate.column.columnDef.footer != null
  );
  const columnsUntilNextFooter =
    nextFooterIndex === -1 ? remainingColumns : nextFooterIndex - index;
  const hasFooter = header.column.columnDef.footer != null;

  // Without a following footer, do not stretch across the remaining columns.
  const autoColSpan = nextFooterIndex === -1 ? header.colSpan : nextFooterIndex - index;
  const requestedColSpan = hasFooter
    ? (header.column.columnDef.meta?.footerColSpan ?? autoColSpan)
    : header.colSpan;

  return Math.max(1, Math.min(requestedColSpan, remainingColumns, columnsUntilNextFooter));
}

export type DataTableProps = {
  /** Shown when there are no rows. */
  emptyMessage?: React.ReactNode;
  /** Optional footer row(s), rendered inside `<TableFooter />`. */
  footer?: React.ReactNode;
} & React.ComponentProps<typeof Table>;

export function DataTable({ emptyMessage = "No results.", footer, ...props }: DataTableProps) {
  const table = useTableContext();

  const columnFooterGroups = footer ? [] : table.getFooterGroups();
  const showColumnFooters = columnFooterGroups.some((footerGroup) =>
    footerGroup.headers.some((header) => header.column.columnDef.footer != null)
  );
  const leafFooterDepth = columnFooterGroups.reduce(
    (maxDepth, footerGroup) => Math.max(maxDepth, footerGroup.depth),
    -1
  );

  return (
    <Table {...props}>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <table.AppHeader key={header.id} header={header}>
                {(header) => (
                  <TableHead key={header.id} data-align={header.column.columnDef.meta?.align}>
                    {header.isPlaceholder ? null : (
                      <>
                        <table.FlexRender header={header} />
                        {/* Filters are opt-in per column via `meta.filterVariant`. */}
                        {header.column.getCanFilter() &&
                        header.column.columnDef.meta?.filterVariant ? (
                          <DataTableFilterField
                            column={header.column}
                            options={header.column.columnDef.meta?.filterOptions}
                          />
                        ) : null}
                      </>
                    )}
                  </TableHead>
                )}
              </table.AppHeader>
            ))}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {table.getRowModel().rows.length ? (
          table.getRowModel().rows.map((row) => (
            <TableRow data-state={row.getIsSelected() && "selected"} key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id} data-align={cell.column.columnDef.meta?.align}>
                  <table.FlexRender cell={cell} />
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell className="h-24 text-center" colSpan={table.getVisibleLeafColumns().length}>
              {emptyMessage}
            </TableCell>
          </TableRow>
        )}
      </TableBody>
      {footer ? (
        <TableFooter>{footer}</TableFooter>
      ) : showColumnFooters ? (
        <TableFooter>
          {columnFooterGroups.map((footerGroup) => {
            const isLeafFooterGroup = footerGroup.depth === leafFooterDepth;
            let coveredColumns = 0;

            return (
              <TableRow key={footerGroup.id}>
                {footerGroup.headers.map((footer, index) => {
                  // Skip columns already covered by a previous colspan cell.
                  if (coveredColumns > 0) {
                    coveredColumns -= 1;
                    return null;
                  }

                  // Grouped header rows are non-overlapping already: each
                  // header's colSpan is the number of visible leaf columns
                  // beneath it. Only the leaf row needs custom footer spans.
                  const colSpan = isLeafFooterGroup
                    ? getFooterColSpan(footerGroup.headers, index)
                    : Math.max(1, footer.colSpan);

                  if (isLeafFooterGroup) {
                    // Clamped to the remaining columns and the next footer cell.
                    coveredColumns = colSpan - 1;
                  }

                  return (
                    <TableCell
                      key={footer.id}
                      colSpan={colSpan > 1 ? colSpan : undefined}
                      data-align={footer.column.columnDef.meta?.align}
                    >
                      {footer.isPlaceholder || !footer.column.columnDef.footer ? null : (
                        <table.FlexRender footer={footer} />
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            );
          })}
        </TableFooter>
      ) : null}
    </Table>
  );
}
