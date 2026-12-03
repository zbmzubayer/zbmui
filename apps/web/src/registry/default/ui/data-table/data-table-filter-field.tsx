"use client";

import { type ComponentProps, useEffect, useMemo, useRef, useState } from "react";

import type { Column, RowData } from "@tanstack/react-table";

import { cn } from "@/lib/cn";
import { type DataTableFeatures, useTableContext } from "@/registry/default/hooks/use-data-table";
import { Input } from "@/registry/default/ui/input";
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select";

const ALL_VALUE = "__all__";
const MAX_SELECT_OPTIONS = 5000;

type FilterValue = string | number;

export interface FilterOption {
  label: React.ReactNode;
  value: FilterValue;
}

/** An input that waits `debounce` ms after the last keystroke before calling `onChange`. */
function DebouncedInput({
  value: externalValue,
  onChange,
  debounce = 500,
  ...props
}: {
  value: FilterValue;
  onChange: (value: string) => void;
  debounce?: number;
} & Omit<ComponentProps<typeof Input>, "value" | "onChange">) {
  const [value, setValue] = useState(externalValue);

  // Keep the input in sync when the filter is changed or cleared elsewhere.
  useEffect(() => {
    setValue(externalValue);
  }, [externalValue]);

  // Always call the latest handler without restarting the debounce timer when
  // the parent passes a new inline `onChange` on each render.
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });

  useEffect(() => {
    if (value === externalValue) {
      return;
    }
    const timeout = setTimeout(() => onChangeRef.current(String(value)), debounce);
    return () => clearTimeout(timeout);
  }, [value, externalValue, debounce]);

  return <Input {...props} onChange={(event) => setValue(event.target.value)} value={value} />;
}

export type DataTableFilterFieldProps<TData extends RowData> = {
  /** The column to filter, e.g. `header.column`. */
  column: Column<DataTableFeatures, TData>;
  /**
   * Overrides `column.columnDef.meta.filterVariant`. Defaults to `"text"`.
   * - `text`: debounced text search.
   * - `range`: debounced min/max number inputs (placeholders show the faceted range).
   * - `select`: a select built from the column's unique faceted values.
   * - `multi-select`: like `select` but multiple values can be picked. The filter
   *   value is an array, so use `filterFn: "arrHas"` on the column.
   */
  variant?: "text" | "range" | "select" | "multi-select";
  /** Debounce delay in ms for the text and range inputs. */
  debounce?: number;
  /**
   * Fixed options for the `select` and `multi-select` variants. When omitted, they are
   * derived from the column's values in the *unfiltered* data, so the list does not change
   * as other columns are filtered. Currently selected values are always kept in the list.
   */
  options?: FilterOption[];
  /** Placeholder for the select's "All" option. */
  allLabel?: string;
  className?: string;
};

export function DataTableFilterField<TData extends RowData>({
  column,
  variant,
  debounce = 500,
  options,
  allLabel = "All",
  className,
}: DataTableFilterFieldProps<TData>) {
  const table = useTableContext();
  const filterVariant = variant ?? column.columnDef.meta?.filterVariant ?? "text";
  const filterValue = column.getFilterValue();
  const uniqueValues = column.getFacetedUniqueValues();

  // Unique values from the unfiltered rows (not `getFacetedUniqueValues`, which drops values
  // hidden by other columns' filters and would remove a selected option from under the select).
  const preFilteredRows = table.getPreFilteredRowModel().flatRows;
  const selectOptions = useMemo<FilterOption[]>(() => {
    if (filterVariant !== "select" && filterVariant !== "multi-select") {
      return [];
    }

    const selectedValues = Array.isArray(filterValue)
      ? (filterValue as FilterValue[])
      : filterValue == null
        ? []
        : [filterValue as FilterValue];

    const base: FilterOption[] =
      options ??
      Array.from(new Set(preFilteredRows.map((row) => row.getValue(column.id))))
        .filter((value): value is FilterValue => value != null)
        .sort()
        .slice(0, MAX_SELECT_OPTIONS)
        .map((value) => ({ label: String(value), value }));

    const known = new Set(base.map((option) => String(option.value)));
    const missing = selectedValues
      .filter((value) => !known.has(String(value)))
      .map((value) => ({ label: String(value), value }));

    return [...base, ...missing];
  }, [options, preFilteredRows, column.id, filterVariant, filterValue]);

  if (filterVariant === "range") {
    const [min, max] = column.getFacetedMinMaxValues() ?? [];
    const [minValue, maxValue] = (filterValue as [number?, number?] | undefined) ?? [];

    // An empty input clears that bound so the filter is dropped when both are empty.
    const setBounds = (next: [number | undefined, number | undefined]) =>
      column.setFilterValue(next[0] === undefined && next[1] === undefined ? undefined : next);
    const toBound = (raw: string) => (raw === "" ? undefined : Number(raw));

    return (
      <div data-slot="data-table-filter-field" className={cn("flex gap-2", className)}>
        <DebouncedInput
          aria-label="Minimum"
          className="w-28 min-w-0 flex-1"
          debounce={debounce}
          max={max}
          min={min}
          onChange={(raw) => setBounds([toBound(raw), maxValue])}
          placeholder={`Min${min !== undefined ? ` (${min})` : ""}`}
          size="sm"
          type="number"
          value={minValue ?? ""}
        />
        <DebouncedInput
          aria-label="Maximum"
          className="w-28 min-w-0 flex-1"
          debounce={debounce}
          max={max}
          min={min}
          onChange={(raw) => setBounds([minValue, toBound(raw)])}
          placeholder={`Max${max !== undefined ? ` (${max})` : ""}`}
          size="sm"
          type="number"
          value={maxValue ?? ""}
        />
      </div>
    );
  }

  if (filterVariant === "multi-select") {
    const selected = Array.isArray(filterValue) ? (filterValue as FilterValue[]).map(String) : [];

    return (
      <Select
        multiple
        onValueChange={(value: string[]) => column.setFilterValue(value.length ? value : undefined)}
        value={selected}
      >
        <SelectTrigger className={className} data-slot="data-table-filter-field" size="sm">
          <SelectValue>
            {(value: string[]) =>
              value.length === 0
                ? allLabel
                : value.length > 1
                  ? `${value[0]} (+${value.length - 1} more)`
                  : value[0]
            }
          </SelectValue>
        </SelectTrigger>
        <SelectPopup>
          {selectOptions.map((option) => (
            <SelectItem key={String(option.value)} value={String(option.value)}>
              {option.label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    );
  }

  if (filterVariant === "select") {
    const items = [
      { label: allLabel, value: ALL_VALUE },
      ...selectOptions.map((option) => ({ label: option.label, value: String(option.value) })),
    ];

    return (
      <Select
        items={items}
        onValueChange={(value) =>
          column.setFilterValue(value === null || value === ALL_VALUE ? undefined : value)
        }
        value={filterValue === undefined ? ALL_VALUE : String(filterValue)}
      >
        <SelectTrigger className={className} data-slot="data-table-filter-field" size="sm">
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    );
  }

  return (
    <DebouncedInput
      className={className}
      data-slot="data-table-filter-field"
      debounce={debounce}
      onChange={(value) => column.setFilterValue(value === "" ? undefined : value)}
      placeholder={`Search... (${uniqueValues.size})`}
      size="sm"
      type="text"
      value={(filterValue ?? "") as string}
    />
  );
}
