# BL Ecosystem — Shared Design System

This folder is the single source of truth for design across every app in the BL ecosystem: `batchlane-global-platform`, `batchlane-india-platform`, `batchlane-uae-platform`, `BL-CATALOG-APP`, and `bl-app-template`. It exists because those apps independently hand-wrote the same color palette, the same Tailwind theme mapping, and the same button styles — three copies of the same file, drifting slowly apart. This is that file, written once.

If you're changing a color, adding a component, or wondering why a lint warning is telling you not to write `#2563eb`, start here.

This is a living document — when you add a token, a component, or a rule, update this file in the same PR. A design system doc that's out of sync with the code is worse than no doc.

## What's in here

| Package | What it is | Import as |
|---|---|---|
| `bl-design-tokens/` | Color palette (light + dark), CSS variables, Tailwind `@theme` mapping | `@bl/design-tokens` |
| `bl-ui/` | React components built on the tokens: `Button`, `Card`, `Container`, `Badge`, `PageShell` | `@bl/ui` |
| `eslint-plugin-bl-design/` | ESLint rules that catch hardcoded hex colors and raw arbitrary Tailwind values before they ship | `eslint-plugin-bl-design` |

Each app depends on these via `file:` references in `package.json` (e.g. `"@bl/design-tokens": "file:../packages/bl-design-tokens"`), since the apps live as sibling folders rather than in a single npm workspace. After pulling changes to any package here, run `npm install` in the consuming app to pick them up.

## @bl/design-tokens

### The palette

Every color used anywhere in the ecosystem should trace back to one of these tokens. If you need a color that isn't here, that's a design decision — raise it, don't invent a hex value inline.

| Token | Light | Dark | Use for |
|---|---|---|---|
| `page` | `#f8fafc` | `#0a0a0b` | App background |
| `card` | `#ffffff` | `#141416` | Card/panel surfaces |
| `cardElevated` | `#f1f5f9` | `#1c1c1f` | Dropdowns, modals, mega menus |
| `border` | `#e2e8f0` | `#27272a` | Default border |
| `textPrimary` | `#0f172a` | `#ececef` | Headings, body text |
| `textSecondary` | `#475569` | `#a1a1aa` | Secondary text |
| `textMuted` | `#64748b` | `#a1a1aa` | Placeholders, captions |
| `accent` | `#2563eb` | `#38bdf8` | Primary CTA, links, focus ring |
| `brand` | `#1a2b4a` | `#1e293b` | Business/checkout CTA, brand surfaces |
| `success` / `warning` / `danger` | `#16a34a` / `#d97706` / `#dc2626` | `#22c55e` / `#f59e0b` / `#ef4444` | Status |

Full list: `bl-design-tokens/src/colors.ts` (`lightColors` / `darkColors`). Dark mode's `accent` (`#38bdf8`, sky) is deliberately distinct from light mode's `accent` (`#2563eb`, blue) — don't "fix" that, it's intentional (see the comment in `colors.ts`).

### How to consume it

**In Tailwind classes (preferred):** import the `tailwind` / `components` class-string tokens.

```ts
import { tailwind, components } from "@bl/design-tokens";

<div className={tailwind.bgCard}>...</div>
<button className={components.buttonPrimary}>Save</button>
```

**In raw CSS / inline styles:** reference the CSS variable directly, or use `cssVar()`.

```ts
import { cssVar } from "@bl/design-tokens";

style={{ borderColor: cssVar("border") }}
// or just: style={{ borderColor: "var(--bl-border)" }}
```

**In charts, PDFs, or anywhere else you need a raw hex value at runtime:**

```ts
import { getThemeColors } from "@bl/design-tokens";
const colors = getThemeColors("dark");
```

**Never** write `#2563eb` (or any other hex literal) directly in component code. That's what `eslint-plugin-bl-design` exists to catch — see below.

### Wiring a new app to the tokens

1. Add the CSS-var injection: a server component that renders `generateThemeVariablesCss()` from `@bl/design-tokens` inside a `<style>` tag in `<head>` (see any platform's `ThemeVariables.tsx` for the pattern, or `bl-app-template/apps/web/src/components/theme/ThemeVariables.tsx`).
2. Import `@bl/design-tokens/tailwind-theme.css` into your `globals.css`, or copy its `@theme inline` block into your own local `tailwind-theme.css` if your Tailwind setup expects a same-directory file (this is why india/uae/global each carry a *local copy* of the `@theme` block — Tailwind v4 needs it same-directory as the CSS entry point in those repos' current setup. Keep any local copy in sync with `bl-design-tokens/tailwind-theme.css` by hand until that's automated).
3. Add `text-2xs` (see below) and the ecosystem `:focus-visible` rule if you copied rather than imported — both are in `bl-design-tokens/tailwind-theme.css`.

### `text-2xs`

A 10px/0.625rem utility for micro-labels (badges, tag chips, nav micro-copy) — added because `text-[10px]` and `text-[11px]` were independently reinvented as arbitrary values in 250+ places across the ecosystem before this existed. If you need a one-off text size smaller than `text-xs` (12px), use `text-2xs`, not a new arbitrary value.

## @bl/ui

Five components, all built on the tokens above. The point is one implementation of "what does a button look like," not five hand-rolled `*Button` components per app with slightly different padding.

| Component | Variants | Notes |
|---|---|---|
| `Button` | `primary`, `brand`, `secondary`, `inverse`, `inverseOutline` | `inverse*` are for CTAs on dark/brand hero backgrounds — use instead of `!important`-overriding `secondary` |
| `Card` | `default`, `interactive`, `padded`, `elevated` | |
| `Container` | `default` (`max-w-7xl`), `narrow`, `wide` | Standard page-content wrapper |
| `Badge` | `neutral`, `accent`, `success`, `warning`, `danger` | Status chips |
| `PageShell` | — | `min-h-screen` + app background/text tokens + `Container` |

```tsx
import { Button, Card } from "@bl/ui";

<Card variant="interactive">
  <Button variant="brand" as={Link} href="/checkout">Checkout</Button>
</Card>
```

`as` lets you render the button/container as something else (typically Next's `Link`) while keeping the styling — `<Button as={Link} href="...">`.

### When to extend vs. override

If you find yourself passing extra `className` overrides to a `@bl/ui` component more than once for the same visual effect, that's a signal the component needs a new variant, not another override. See `CONTRIBUTING.md` for how to add one.

## eslint-plugin-bl-design

Two rules, both shipped at `"warn"` by default (see `configs.recommended`):

- **`no-hardcoded-hex-color`** — flags any `#rgb`/`#rrggbb`/`#rrggbbaa` literal in source. Use a token instead.
- **`no-raw-arbitrary-tailwind`** — flags Tailwind arbitrary values whose bracket content is a bare length or hex (`text-[10px]`, `bg-[#fff]`, `min-h-[76px]`). Arbitrary values that reference a CSS variable (`text-[var(--bl-accent)]`, `bg-[radial-gradient(...,var(--bl-accent),...)]`) are explicitly allowed — those are token-driven, not scale escapes.

Wired into `batchlane-global-platform`, `batchlane-india-platform`, `batchlane-uae-platform`, `BL-CATALOG-APP`, and `bl-app-template`'s `eslint.config.mjs`. See `CONTRIBUTING.md` for the exception policy and how to escalate a repo from `warn` to `error` once its baseline is clean.

## Why `file:` and not a real npm workspace

The five apps aren't currently set up as one npm workspace (each has its own git history, its own Vercel project, its own deploy pipeline). `file:` dependencies get us shared code without forcing a bigger monorepo restructure. The tradeoff: after editing anything in `packages/`, every consuming app needs `npm install` re-run to pick up the change (there's no live-reload across the `file:` boundary). If this becomes a real workflow pain, converting `bl-ecosystem/` into a proper npm/pnpm workspace is the next step — ask before doing it, it's a bigger structural change than anything else in here.

## Origin

This design system was extracted in August 2026 from a cross-repo design audit that found `batchlane-global-platform`, `batchlane-india-platform`, and `batchlane-uae-platform` had independently converged on the identical palette and Tailwind v4 architecture — real convergent evolution, just never consolidated. See `BL_Ecosystem_Design_Audit.docx` at the `bl-ecosystem` root for the full findings.
