# core-platform-themes

The VariableWorks theme foundation for Core Platform. Theme implementations use
Tailwind CSS at build time; applications consume a stable, semantic CSS contract
and do not need Tailwind or Bootstrap classes in their metadata.

## Development

```sh
npm ci
npm test
npm run build
npm run test:build
```

Open `preview/index.html` after building to see the default theme, responsive
layouts, light/dark modes, density and component states.

The generated theme package is in `dist/default/`. It contains the stylesheet and
manifest, not Tailwind or other runtime dependencies.

## Theme contract

- `foundation/`: shared layout behaviour and accessibility.
- `themes/default/tokens.css`: colours, spacing, typography and other design tokens.
- `themes/default/components/`: visual styles for semantic `vws-*` classes.
- `docs/layout.md`: responsive layout host and column contract.

CSS is scoped beneath `data-vws-theme`. The existing generic flex row and auto-fit
grid remain available; the metadata layout is a separate explicit 12-column
contract.

The frontend migration is separate: existing Bootstrap-dependent templates must
not have Bootstrap removed until migrated and tested.
