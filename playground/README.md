# ServlyNumberInput Lab

Focused interactive documentation for `@servlyui/number-input`. The lab imports the package source through Vite aliases, so every local package edit is reflected without publishing to npm.

## Run locally

From the repository root:

```bash
npm run playground:install
npm run playground:dev
```

The lab demonstrates live theme, size, numeric mode, range, suffix, token, haptic, read-only, and slot-animation behavior. Its generated snippet tracks the selected controls.

## Verify

```bash
npm run playground:build
```

The separate Servly UI Storybook repository is the deployable catalogue for package-level stories. This lab stays deliberately focused on inspecting one component in depth.
