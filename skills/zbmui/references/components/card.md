# Card

Displays related content and actions in a bordered panel.

## Install

```bash
npx @zbmui/cli@latest add card --yes --cwd "<app-root>"
```

## Import

```tsx
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
```

## Anatomy

- `Card` — bordered container that lays out its sections in a column
- `CardHeader` — title, description, and optional action row at the top
- `CardTitle`, `CardDescription` — styled header text
- `CardAction` — pins an element (usually a button) to the top-right of the header
- `CardContent` — main content area
- `CardFooter` — actions row at the bottom

## Example

```tsx
<Card>
  <CardHeader>
    <CardTitle>Notifications</CardTitle>
    <CardDescription>You have 3 unread notifications.</CardDescription>
    <CardAction>
      <Button size="sm" variant="outline">
        Edit
      </Button>
    </CardAction>
  </CardHeader>
  <CardContent>Notification list goes here.</CardContent>
  <CardFooter>
    <Button>Mark all as read</Button>
  </CardFooter>
</Card>
```

## Accessibility

- The parts render plain `div`s. Nest a real heading element inside `CardTitle` when the card starts a new section.
- Give icon-only controls inside `CardAction` an accessible name with `aria-label`.
- Do not use a card to imply a section exists; keep the heading order meaningful.

## Pitfalls

- Put body content in `CardContent` so its padding adjusts against `CardHeader` and `CardFooter`.
- Change padding with `--card-spacing` on `Card`, not with `p-*` classes on each part.
- For a divider, use `border-b` on `CardHeader` or `border-t` on `CardFooter`; the padding rules look for those exact classes.
- Put at most one `CardAction` in a header; it is positioned in the header's trailing column.

## References

- [ZBM UI documentation](https://ui.zubayer.dev/docs/components/card)
