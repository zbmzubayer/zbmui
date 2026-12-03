"use client";

import { cn } from "@/lib/cn";
import { useTableContext } from "@/registry/default/hooks/use-data-table";
import {
  Pagination,
  PaginationContent,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationNext,
  PaginationPrevious,
  PaginationSummary,
} from "@/registry/default/ui/pagination";
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select";

export function DataTablePagination({ className, ...props }: React.ComponentProps<"div">) {
  const table = useTableContext();

  return (
    <div className={cn("@container", className)} {...props}>
      <div className="flex items-center justify-between gap-5 text-sm">
        <div className="text-muted-foreground">
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
        <div className="flex items-center gap-3">
          <p className="@max-3xl:hidden tabular-nums">
            Showing {table.getRowModel().rows.length.toLocaleString()} of{" "}
            {table.getRowCount().toLocaleString()} Rows
          </p>
          <Select
            value={table.state.pagination.pageSize}
            onValueChange={(value) => table.setPageSize(Number(value))}
          >
            <SelectTrigger className="w-20">
              <SelectValue>{(value: number) => (value === Infinity ? "All" : value)}</SelectValue>
            </SelectTrigger>
            <SelectPopup>
              {[10, 20, 30, 40, 50, 100].map((pageSize) => (
                <SelectItem key={pageSize} value={pageSize}>
                  {pageSize}
                </SelectItem>
              ))}
              <SelectItem value={Infinity}>All</SelectItem>
            </SelectPopup>
          </Select>
        </div>
        <Pagination className="flex items-center gap-5">
          <PaginationSummary className="inline-flex gap-2 tabular-nums">
            <span>Page</span>
            <strong className="tabular-nums">
              {(table.state.pagination.pageIndex + 1).toLocaleString()} of{" "}
              {table.getPageCount().toLocaleString()}
            </strong>
          </PaginationSummary>
          <PaginationContent>
            <PaginationItem>
              <PaginationFirst
                render={
                  <button
                    type="button"
                    onClick={() => table.firstPage()}
                    disabled={!table.getCanPreviousPage()}
                  />
                }
                variant="outline"
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationPrevious
                render={
                  <button
                    type="button"
                    onClick={() => table.previousPage()}
                    disabled={!table.getCanPreviousPage()}
                  />
                }
                variant="outline"
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext
                render={
                  <button
                    type="button"
                    onClick={() => table.nextPage()}
                    disabled={!table.getCanNextPage()}
                  />
                }
                variant="outline"
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationLast
                render={
                  <button
                    type="button"
                    onClick={() => table.lastPage()}
                    disabled={!table.getCanLastPage()}
                  />
                }
                variant="outline"
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}
