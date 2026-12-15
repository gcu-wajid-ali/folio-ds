# Folio DS

Cross-platform design system starter: **shared tokens**, **React (web)**, and **React Native**.

Built as original portfolio work to demonstrate design-system architecture (tokens → platform packages → Storybook → tests → CI). It is **not affiliated with any employer** and contains **no proprietary code**.

## Packages

| Package | Description |
| --- | --- |
| [`@folio-ds/tokens`](./packages/tokens) | Color, space, type, radius, elevation, motion + CSS variable export |
| [`@folio-ds/react`](./packages/react) | Web primitives (21): Button, IconButton, TextField, TextArea, SearchField, Badge, Chip, Card, Switch, Checkbox, Radio, Avatar, Spinner, Skeleton, Alert, ProgressBar, Divider, ListItem, Tabs, Modal, Slider |
| [`@folio-ds/react-native`](./packages/react-native) | Mobile parity for the same 21 primitives |
| [`@folio-ds/docs`](./apps/docs) | Storybook documentation |

## Architecture ideas (high level)

Inspired by how mature systems are usually organized — not by copying any private implementation:

- Foundations / tokens as the single source of truth
- Platform packages that consume tokens (web CSS variables vs RN StyleSheet numbers)
- Atomic-style components with Storybook docs and accessibility affordances
- Automated typecheck, unit tests, and Storybook build in CI

## Quick start

```bash
npm install
npm run build
npm test
npm run storybook
```

Storybook: [http://localhost:6006](http://localhost:6006)

## Usage (web)

```tsx
import '@folio-ds/tokens/css';
import '@folio-ds/react/styles.css';
import { Button, TextField, Card } from '@folio-ds/react';

export function Example() {
  return (
    <Card title="Welcome">
      <TextField label="Email" placeholder="you@example.com" />
      <Button>Continue</Button>
    </Card>
  );
}
```

## Usage (React Native)

```tsx
import { Button, TextField, Card } from '@folio-ds/react-native';

export function Example() {
  return (
    <Card title="Welcome">
      <TextField label="Email" placeholder="you@example.com" />
      <Button>Continue</Button>
    </Card>
  );
}
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run build` | Build tokens, react, react-native |
| `npm test` | Vitest + Testing Library (web) |
| `npm run typecheck` | TypeScript across workspaces |
| `npm run storybook` | Local docs |
| `npm run build-storybook` | Static Storybook output |

## Roadmap

- Theme switching (light / dark)
- denser form controls (Checkbox, Radio, Select)
- RN example Expo app
- Chromatic / visual regression
- Publish packages to npm under `@folio-ds/*`

## License

MIT © Wajid Ali
