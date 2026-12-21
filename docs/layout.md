# Responsive layout contract

The metadata runtime places classes on actual component hosts, not on inner
wrappers. The classes describe structure, not appearance.

| Class | Purpose |
| --- | --- |
| `vws-layout-grid` | Full-width vertical layout root |
| `vws-layout-row` | Responsive, twelve-track CSS grid |
| `vws-layout-column` | Block-level grid item, with shrinkable content |
| `vws-row` | Existing flexible horizontal arrangement |
| `vws-grid` | Existing automatic card grid |
| `vws-stack` | Existing vertical flex stack |

A row's direct children are the grid items. Each defaults to all twelve tracks.
A column can specify a width via inline custom properties on its host. Values
must be integers from 1 to 12; the runtime is responsible for validating them.

| Property | Applies from |
| --- | --- |
| `--vws-span-base` | All widths (default 12) |
| `--vws-span-sm` | 40rem / 640px |
| `--vws-span-md` | 48rem / 768px |
| `--vws-span-lg` | 64rem / 1024px |
| `--vws-span-xl` | 80rem / 1280px |
| `--vws-span-2xl` | 96rem / 1536px |

Pixel equivalents assume a 16px initial font size. Unspecified breakpoints
inherit the previous configured width. Nested rows reset their children's spans
rather than inheriting the outer column's width. Gaps are controlled by the
existing `--vws-space-md` theme token; no negative margins are needed.

```html
<container-grid class="vws-layout-grid">
  <container-row class="vws-layout-row">
    <container-col class="vws-layout-column" style="--vws-span-md: 6">
      <div class="vws-card">First card</div>
    </container-col>
    <container-col class="vws-layout-column" style="--vws-span-md: 6">
      <div class="vws-card">Second card</div>
    </container-col>
  </container-row>
</container-grid>
```

This produces two full-width columns on mobile and two equal columns from the
medium breakpoint. Third-party themes can consume the same properties directly
without Tailwind.

The planned frontend metadata representation is `span: 6` or
`span: { "base": 12, "md": 6 }`. It is not yet implemented by this theme-only
change. Legacy Bootstrap column metadata should be translated during the
frontend migration; the theme itself does not interpret Bootstrap class names.
