# Combobox

Combines a text input with a filterable list and supports single or multiple selection.

## Install

```bash
npx @zbmui/cli@latest add combobox --yes --cwd "<app-root>"
```

## Import

```tsx
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from "@/components/ui/combobox";
```

## Anatomy

- `Combobox` — generic root state and item collection
- `ComboboxInput` — input with optional trigger, clear control, addon, and size options
- `ComboboxPopup` — portal and positioner wrapper
- `ComboboxList` — scrollable results
- `ComboboxItem` — selectable option with indicator
- `ComboboxEmpty` — no-results state
- `ComboboxGroup`, `ComboboxGroupLabel`, and `ComboboxSeparator` organize options
- `ComboboxStatus` communicates loading or counts
- Chips parts support multiple selection

## Example

```tsx
const frameworks = ["Astro", "Next.js", "Nuxt", "React", "Svelte", "Vue"];

<Combobox items={frameworks} itemToStringValue={(item) => item}>
  <ComboboxInput aria-label="Select a framework" placeholder="Select a framework" showClear />
  <ComboboxPopup>
    <ComboboxList>
      {(item: string) => (
        <ComboboxItem key={item} value={item}>
          {item}
        </ComboboxItem>
      )}
    </ComboboxList>
    <ComboboxEmpty>No framework found.</ComboboxEmpty>
  </ComboboxPopup>
</Combobox>;
```

## Value selection with IDs

When the app or form stores an ID rather than the item object, build the collection with `createComboboxItems`. `value`, `defaultValue`, and `onValueChange` use the ID; the list still receives the original items, and the label is used for the input text and filtering.

```tsx
import { createComboboxItems } from "@/components/ui/combobox";

const items = createComboboxItems(users, {
  getValue: (user) => user.id,
  getLabel: (user) => user.name,
});

<Combobox items={items} value={userId} onValueChange={setUserId}>
  <ComboboxInput aria-label="Assignee" placeholder="Select a user" />
  <ComboboxPopup>
    <ComboboxEmpty>No users found.</ComboboxEmpty>
    <ComboboxList>
      {(user: (typeof users)[number]) => (
        <ComboboxItem key={user.id} value={user.id}>
          {user.name}
        </ComboboxItem>
      )}
    </ComboboxList>
  </ComboboxPopup>
</Combobox>;
```

With static data, create the collection at module scope. When the data is loaded or replaced at runtime, memoize it so it is rebuilt only when the data changes:

```tsx
const items = React.useMemo(
  () =>
    createComboboxItems(users, {
      getValue: (user) => user.id,
      getLabel: (user) => user.name,
    }),
  [users]
);
```

If `createComboboxItems` is missing from the installed `combobox.tsx`, the component predates it; see the [Base UI guide](https://base-ui.com/react/components/combobox#value-selection-with-ids) and update the component.

## Options

- `ComboboxInput` supports `size`, `startAddon`, `showTrigger`, `showClear`, `inputGroupProps`, `triggerProps`, and `clearProps`.
- `ComboboxItem` supports `indicatorPosition="start" | "end"`.
- For multiple values, use `ComboboxChips`, `ComboboxChipsInput`, `ComboboxChip`, and `ComboboxChipRemove`; confirm controlled value shape in installed source.
- `ComboboxCollection`, `useComboboxFilter`, and `groupComboboxItems` support advanced filtering and grouping.

## Accessibility

- Label the input.
- Keep result highlighting and item indicators available to keyboard and assistive technology.
- Use `ComboboxStatus` for async result states rather than leaving the input silent.

## Pitfalls

- Do not use a combobox when options are few and non-searchable; use `Select`.
- Do not assume single and multiple values have the same shape.
- Keep the `value` prop and each `ComboboxItem` `value` the same type. With `{ label, value }` items, `<ComboboxItem value={item}>` selects the whole object, not `item.value`.
- Do not rely on `items` alone for callback types; TypeScript infers the value type from `value`, `defaultValue`, and the callbacks.
- Without `createComboboxItems`, `itemToStringLabel` is also called with each entry of `items` while filtering. A lookup by ID over object items returns nothing and empties the list.
- Do not remove the popup portal/positioner layers; they anchor and size the list.

## References

- [ZBM UI documentation](https://ui.zubayer.dev/docs/components/combobox)
- [Base UI Combobox](https://base-ui.com/react/components/combobox)
