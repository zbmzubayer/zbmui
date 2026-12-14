# Pagination

Navigation controls for moving between pages of content.

## Install

```bash
npx @zbmui/cli@latest add pagination --yes --cwd "<app-root>"
```

## Import

```tsx
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationSummary,
} from "@/components/ui/pagination";
```

## Anatomy

- `Pagination` — `<nav aria-label="pagination">`
- `PaginationContent` — `<ul>` that lays out the items
- `PaginationItem` — `<li>` wrapper
- `PaginationLink` — a page link or button
- `PaginationPrevious`, `PaginationNext`, `PaginationFirst`, `PaginationLast` — navigation links
- `PaginationEllipsis` — non-interactive "more pages" marker
- `PaginationSummary` — muted text such as "Page 1 of 20"

## Example

```tsx
<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="#" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#">1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" isActive>
        2
      </PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationEllipsis />
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="#" />
    </PaginationItem>
  </PaginationContent>
</Pagination>
```

Client state with buttons, or Next.js `Link`:

```tsx
<PaginationLink render={<button type="button" />} isActive={page === 1} onClick={() => setPage(1)}>
  1
</PaginationLink>

<PaginationLink render={<Link href="/items?page=2" />}>2</PaginationLink>
```

## Options

- `isActive` marks the current page: sets `aria-current="page"` and applies `activeVariant`.
- `variant` styles inactive links (default `ghost`); `activeVariant` styles the current page (default `outline`).
- `size` accepts the `Button` sizes. `PaginationLink` defaults to `icon`.
- `label` on `PaginationPrevious` and `PaginationNext` shows text next to the icon. It is hidden on small screens.
- `icon` replaces the default chevron icon.
- `render` replaces the default `<a>`.
- `PaginationFirst` and `PaginationLast` are icon-only and take no `label`.

## Accessibility

- The `nav` is labelled `pagination`. Give icon-only links an `aria-label` such as "Go to next page" when no `label` is set.
- Always set `isActive` on the current page so `aria-current` is exposed.

## Pitfalls

- Pagination only renders controls. It does not compute pages or ellipses; derive those from your data.
- When using `render={<button />}`, add `type="button"` and an `onClick` handler.
- It depends on `buttonVariants` from the Button component, which the CLI installs as a dependency.
- For a full table pager with page size and selected-row count, use `DataTablePagination` from `DataTable`.

## References

- [ZBM UI documentation](https://ui.zubayer.dev/docs/components/pagination)
