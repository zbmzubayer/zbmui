# Table

A styled HTML table with a default and a rounded card variant.

## Install

```bash
npx @zbmui/cli@latest add table --yes --cwd "<app-root>"
```

## Import

```tsx
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
```

## Anatomy

- `Table` — wraps a `<table>` in a horizontally scrollable container
- `TableCaption`, `TableHeader`, `TableBody`, `TableFooter` — caption and row groups
- `TableRow`, `TableHead`, `TableCell` — rows and cells

## Example

```tsx
<Table>
  <TableCaption>A list of recent invoices.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="font-medium">INV001</TableCell>
      <TableCell>Paid</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colSpan={2}>Total</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
  </TableFooter>
</Table>
```

## Options

- `variant` is `default` or `card`. `card` renders rounded, bordered rows inside a card style. Default is `default`.
- `render` replaces the wrapping `<div>` container; the `<table>` is rendered inside it.
- Other props are forwarded to the `<table>` element. Each subcomponent accepts the props of its HTML element.
- `data-[align=center]` and `data-[align=right]` on `TableHead` and `TableCell` align text. `data-state="selected"` on `TableRow` styles a selected row.

## Accessibility

- Use `TableHead` in the header row, and a `TableCaption` or an `aria-label` to name the table.
- Keep real table semantics. Do not rebuild tables from `div`s.

## Pitfalls

- `TableBody` and `TableRow` use `in-data-[variant=...]` selectors, so subcomponents must stay inside `Table` to pick up the variant styles.
- Cells use `whitespace-nowrap`. Override with `className` for long text.
- For sorting, filtering, pagination, and selection, use `DataTable` instead of wiring it by hand.

## References

- [ZBM UI documentation](https://ui.zubayer.dev/docs/components/table)
