# Fieldset

Groups related form controls under a legend.

## Install

```bash
npx @zbmui/cli@latest add fieldset --yes --cwd "<app-root>"
```

## Import

```tsx
import { Fieldset, FieldsetLegend } from "@/components/ui/fieldset";
```

## Anatomy

- `Fieldset` — Base UI fieldset root
- `FieldsetLegend` — the group's accessible name
- `FieldsetPrimitive` — installed Base UI escape hatch

## Example

```tsx
<Fieldset>
  <FieldsetLegend>Billing address</FieldsetLegend>
  <Field>
    <FieldLabel htmlFor="street">Street</FieldLabel>
    <Input id="street" name="street" />
  </Field>
  <Field>
    <FieldLabel htmlFor="city">City</FieldLabel>
    <Input id="city" name="city" />
  </Field>
</Fieldset>
```

## Accessibility

- The legend names the group for assistive technology. Always include `FieldsetLegend`.
- Use it for related radios, checkboxes, or address-style groups, not for general layout.

## Pitfalls

- `Fieldset` adds no layout or spacing; add `className` (for example `flex flex-col gap-4`) as needed.
- Do not nest a visible `<label>` as a replacement for the legend.
- For a single labelled control, use `Field` and `FieldLabel` instead.

## References

- [Base UI Fieldset](https://base-ui.com/react/components/fieldset)
