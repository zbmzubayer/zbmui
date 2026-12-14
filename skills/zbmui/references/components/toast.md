# Toast

Temporary notifications, triggered imperatively from anywhere in the app.

## Install

```bash
npx @zbmui/cli@latest add toast --yes --cwd "<app-root>"
```

The component depends on `buttonVariants` from Button; the CLI installs it as a dependency.

## Import

```tsx
import {
  AnchoredToastProvider,
  ToastProvider,
  anchoredToastManager,
  toastManager,
} from "@/components/ui/toast";
```

## Anatomy

- `ToastProvider` — renders the viewport for stacked toasts
- `AnchoredToastProvider` — renders toasts anchored to an element
- `toastManager`, `anchoredToastManager` — imperative managers (`add`, `update`, `close`, `promise`)
- `ToastPrimitive` — installed Base UI escape hatch for custom renderers

## Setup

Mount the providers once, near the root:

```tsx
<ToastProvider>
  <AnchoredToastProvider>{children}</AnchoredToastProvider>
</ToastProvider>
```

Check whether the project already mounts them before adding another.

## Example

```tsx
toastManager.add({
  title: "Event has been created",
  description: "Monday, January 3rd at 6:00pm",
  type: "success",
});

toastManager.promise(save(), {
  loading: "Saving…",
  success: "Saved",
  error: "Could not save",
});
```

Anchored toast:

```tsx
anchoredToastManager.add({
  title: "Copied!",
  tooltipStyle: true,
  positionerProps: { anchor: buttonRef.current, side: "bottom" },
});
```

## Options

- `ToastProvider` props: `position` (`top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center`, `bottom-right`; default `bottom-right`), `timeout` (default `5000`, `0` disables auto-dismiss), `limit` (default `3`).
- `add` options: `id`, `title`, `description`, `type` (`info`, `success`, `warning`, `error`, `loading`), `timeout`, `priority` (`low`, `high`), `showCloseButton`, `richColors`, `tooltipStyle`, `actionProps`, `positionerProps`, `onClose`, `onRemove`, `data`.
- Reusing an `id` updates that toast in place instead of stacking a new one.
- `showCloseButton` and `richColors` apply only to stacked toasts, not anchored ones.
- `close(id?)` closes one toast, or all when no id is passed.

## Accessibility

- Use `priority: "high"` only for urgent messages; it is announced assertively.
- Do not put essential, long-lived information in a toast. It auto-dismisses.
- If a toast has an action, raise `timeout` so keyboard and screen-reader users can reach it.

## Pitfalls

- Toasts do nothing without a mounted `ToastProvider`; anchored toasts need `AnchoredToastProvider`.
- Use the matching manager: `toastManager` for stacked toasts, `anchoredToastManager` for anchored ones.
- Do not call managers during server rendering; trigger them from client code or event handlers.
- Anchored toasts need an element in `positionerProps.anchor`.

## References

- [ZBM UI documentation](https://ui.zubayer.dev/docs/components/toast)
- [Base UI Toast](https://base-ui.com/react/components/toast)
