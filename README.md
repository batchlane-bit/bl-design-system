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

### Token architecture: single-layer today, and when to add a second layer

`@bl/design-tokens` is currently **single-layer**: every token in `colors.ts` (`page`, `accent`, `danger`, `border`, and so on — see `ThemeColorToken` above) is semantic. There's no exposed primitive scale underneath it — no `blue500`/`slate200`-style tokens that `accent`/`border` are themselves built from. Each semantic token is just a hardcoded hex per mode.

This is legitimately fine for where the ecosystem is today: five apps sharing one palette, two modes (light/dark), no per-brand theming beyond that. Don't add a primitive layer preemptively — it's pure indirection until there's a second axis of variation to justify it.

**The pattern this is worth watching for:** primitive-plus-semantic (a `blue500` primitive scale, with semantic tokens like `accent` aliasing to a specific primitive value per brand/mode) is where most multi-brand design systems end up, because it's what lets the *same* semantic token (`accent`) resolve to a *different* primitive (`blue600` vs `emerald600`) per brand without touching component code — components only ever reference the semantic layer, so they don't need to know a second brand exists.

**When to actually do it:** if BL ends up needing distinct brand identities beyond BL-CATALOG-APP's current one-off palette exception (e.g. a white-label offering, or a second consumer-facing brand with its own color identity sitting on the same component library), that's the trigger — not "some day, for tidiness." At that point:

1. Add a primitive scale (`blue50`...`blue900`, etc.) as a new export alongside the existing semantic tokens — additive, not a replacement.
2. Repoint each semantic token (`accent`, `danger`, ...) to reference a primitive value per brand, instead of a hardcoded hex.
3. Existing component code (`@bl/ui`, and every app consuming `tailwind.bgAccent`-style semantic classes) needs zero changes — it was already only ever touching the semantic layer, which is the entire point of doing it this way instead of retrofitting later under time pressure.

If that trigger never arrives, the single layer stays exactly as it is — this section exists so the decision is made deliberately when the time comes, not rediscovered from scratch.

## @bl/ui

Components, all built on the tokens above. The point is one implementation of "what does a button look like," not five hand-rolled `*Button` components per app with slightly different padding.

| Component | Variants | Notes |
|---|---|---|
| `Button` | `primary`, `brand`, `secondary`, `inverse`, `inverseOutline` | `inverse*` are for CTAs on dark/brand hero backgrounds — use instead of `!important`-overriding `secondary` |
| `Card` | `default`, `interactive`, `padded`, `elevated` | |
| `Container` | `default` (`max-w-7xl`), `narrow`, `wide` | Standard page-content wrapper |
| `Badge` | `neutral`, `accent`, `success`, `warning`, `danger`, `premium` | Status chips. `size`: `sm` \| `md` (default `md`) |
| `PageShell` | — | `min-h-screen` + app background/text tokens + `Container` |
| `TrustBadge` / `TrustScoreBadge` | tones reuse `Badge`'s variant set | See "Trust badges" below |
| `EmptyState` / `ErrorState` | — | See "Empty & error states" below |
| `Stepper` | `active` / `done` / `upcoming` per-step state | See "Stepper" below |
| `FormLabel` | `size`: `xs` \| `sm` (default `sm`) | Adds a required-field marker — see "Required fields" below |

```tsx
import { Button, Card } from "@bl/ui";

<Card variant="interactive">
  <Button variant="brand" as={Link} href="/checkout">Checkout</Button>
</Card>
```

`as` lets you render the button/container as something else (typically Next's `Link`) while keeping the styling — `<Button as={Link} href="...">`.

### Trust badges

`TrustBadge` (single verification/achievement chip) and `TrustScoreBadge` (the numeric "Trust 90" pill) replace india-platform's two components that disagreed on where "excellent" starts (85 vs 88) and uae-platform's raw emoji trust icons. One threshold table, one tone set, real SVG icons.

```tsx
import { TrustBadge, TrustScoreBadge, ShieldCheckIcon, getTrustScoreTier } from "@bl/ui";

<TrustScoreBadge score={92} />
<TrustBadge label="VAT Verified" tone="success" icon={<ShieldCheckIcon />} />
```

`getTrustScoreTier(score)` and `TRUST_SCORE_TIER_THRESHOLDS` are exported so you can reuse the *same* excellent/good/fair/low cutoffs elsewhere (sorting, filtering) without re-deriving them. Each app's own badge-type → tone mapping (e.g. india's `verified_supplier` → `success`) stays local to that app — only the visual primitive and the score-tier math are shared; the badge taxonomy itself is legitimately different per platform (India's GST/PAN-era types vs UAE's VAT/Trade-License types).

### Empty & error states

```tsx
import { EmptyState, ErrorState } from "@bl/ui";

<EmptyState title="No suppliers yet" description="Suppliers you save will show up here." />
<ErrorState reset={reset} />  {/* inside a Next error.tsx, `reset` comes from Next itself */}
```

Use these for both (a) Next's `loading.tsx`/`error.tsx` route files and (b) inline "no rows" / "fetch failed" states inside a page (pass `bare` to skip the `Card` wrapper when embedding inside a table cell or a surface that already has one). See "loading.tsx / error.tsx convention" below for the file-level rollout.

### Stepper

Shared horizontal step indicator for multi-step flows (wizards, multi-step forms) — replaces independently-reinvented step-nav pills. india-platform's designer wizard (clickable, jump-to-any-step) and its bulk-upload wizard (static, linear-only) both used hand-rolled versions of the same pill-list UI with different hardcoded colors; both now render through this one component.

```tsx
import { Stepper } from "@bl/ui";

<Stepper
  steps={[{ key: "type", label: "Type" }, { key: "upload", label: "Upload" }]}
  currentKey={step}
  isStepComplete={(key) => isStepComplete(key, state)}  // omit for a static list with no "done" state
  onStepClick={(key) => setStep(key)}                    // omit to render non-interactive steps
  numbered                                                // optional: "1. Type" instead of "Type"
/>
```

### Required fields

`FormLabel` wraps a label + its control (`<FormLabel label="..."><input /></FormLabel>`, matching how most forms here already nest a `<label>` around its `<input>`) and adds a consistent required-field marker — a visual `*` plus a screen-reader-only "(required)" suffix — instead of every form omitting one independently. A 2026 audit found admin forms in global-platform with 8-9 fields marked `required` on the underlying `<input>` (real HTML validation) but zero visual indicator anywhere.

```tsx
import { FormLabel } from "@bl/ui";

<FormLabel label="Country name" required>
  <input required value={value} onChange={onChange} />
</FormLabel>
```

Only migrate a field if you already know whether it's required — don't add `required` to a field where that wasn't previously enforced; that's a validation-behavior decision, not a design one.

### `loading.tsx` / `error.tsx` convention

Next's App Router gives every route segment two optional files that automatically wrap that segment (and everything nested under it) in a Suspense boundary and an error boundary, respectively — no manual `<Suspense>` wiring needed:

```
src/app/(admin)/loading.tsx   ← Suspense fallback for (admin) and every route beneath it
src/app/(admin)/error.tsx     ← error boundary for (admin) and every route beneath it
```

Placing these **once at each top-level route-group root** covers every nested page that doesn't define a more specific one of its own — that's the highest-leverage place to add them, not one pair per page. A route can still add its own closer to the leaf if it needs a bespoke skeleton; the group-root pair is the safety net, not the only allowed location.

```tsx
// src/app/(admin)/error.tsx
"use client"; // error.tsx must be a client component
import { ErrorState } from "@bl/ui";

export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="p-8">
      <ErrorState error={error} reset={reset} />
    </div>
  );
}
```

```tsx
// src/app/(admin)/loading.tsx
import { PageShell } from "@bl/ui";

export default function AdminLoading() {
  return (
    <PageShell>
      <div className="animate-pulse p-8">{/* skeleton content, or a spinner for quick actions — see the loading-state convention note below */}</div>
    </PageShell>
  );
}
```

For the empty-vs-error distinction inside a page's own render (not the route-level file): a fetch that *succeeded* with zero rows is `EmptyState`; a fetch that *failed* is `ErrorState`. Don't reuse one component for both — a buyer with genuinely zero saved suppliers and a buyer whose request just 500'd need different copy and different actions (browse suppliers vs. try again).

Loading-state convention (skeleton vs. spinner): use a skeleton when content is still loading its *shape* (a table, a card grid, a detail page — the user needs to see roughly where things will land), and a spinner only for a short, discrete in-flight action (a button mid-submit, a small async refresh inside an already-rendered surface). Don't spinner an entire page that's still shaping its layout.

### When to extend vs. override

If you find yourself passing extra `className` overrides to a `@bl/ui` component more than once for the same visual effect, that's a signal the component needs a new variant, not another override. See `CONTRIBUTING.md` for how to add one.

## Icons

The ecosystem standard is [`lucide-react`](https://lucide.dev) — installed as a direct dependency in `batchlane-global-platform`, `batchlane-india-platform`, `batchlane-uae-platform`, and `BL-CATALOG-APP`'s web app (`^1.33.0`, the first line to support React 19 peer deps), and listed as a `peerDependency` on `@bl/ui` itself.

Rule: if the icon you need already exists in `lucide-react`, import it from there — don't hand-author a new inline `<svg>`. When migrating an existing hand-rolled icon, carry over the original element's `className` (size, color, animation, rotation classes all transfer directly) onto the lucide component; drop `viewBox`/`fill`/`stroke`/`fillRule`/`clipRule` attributes, lucide's components manage those internally and already default to `stroke="currentColor"` so `text-*` color classes keep working.

```tsx
import { ChevronDown, Loader2 } from "lucide-react";

<ChevronDown className="h-3 w-3 shrink-0 text-muted transition-transform duration-200" aria-hidden />
<Loader2 className="h-4 w-4 animate-spin" />  // replaces the old circle+path Tailwind spinner SVG
```

**Legitimate exceptions — don't force these into lucide:** bespoke data visualizations (e.g. `dashboard-primitives.tsx`'s `FlowGraph` connection-graph SVG in global-platform) and any illustration that isn't a generic UI affordance icon. If it's not in the library and isn't a standard action/status glyph (edit, delete, close, chevron, search, warning, checkmark, spinner, etc.), a custom SVG is fine — just don't reach for it when a stock icon already covers the case.

**Rollout status (as of the Phase 2 pass):** global-platform's 6 raw inline SVGs and BL-CATALOG-APP's 2 stray emoji glyphs are fully migrated. india-platform had 132 inline-SVG occurrences across 67 files; the 12 most-duplicated, highest-confidence patterns (71 occurrences across 41 files — X, checkmark, both chevron variants, plus, search, download, menu, triangle-alert, and the two-part spinner) are migrated. The remaining ~41 files in india-platform still have inline SVGs that are either one-off/bespoke or weren't confidently pattern-matched in this pass (e.g. `PublicSiteHeader.tsx`'s close icon uses a path variant one character off from the matched pattern and was deliberately skipped rather than guessed) — worth a follow-up sweep, not urgent. uae-platform's inline-SVG count wasn't part of this pass and should get the same treatment next time someone's in this area.

## Page layout

**Page-root spacing: `space-y-6` by default.** It's already the de facto standard — the single most common `space-y-*` value in india-platform and uae-platform by a wide margin (108/109 occurrences vs. the next-most-common `space-y-4` at 24). Use it on the outermost element a page's content returns:

```tsx
export default function SomePage() {
  return (
    <div className="space-y-6">
      <PageHeader ... />
      {/* sections */}
    </div>
  );
}
```

**Exception: `space-y-8` for list/index pages with several major sections** (header + filter bar + table/grid, or multiple independent card sections stacked on one page) — global-platform's admin list pages (`deployments`, `registries`, `platforms`, `apps`) already lean toward this and it reads fine; the extra breathing room separates unrelated sections better than `space-y-6` does. Detail/edit/form pages (a single resource, a single form) should stay at `space-y-6`.

This isn't lint-enforced (unlike color tokens, spacing is legitimately contextual) — it's a default to reach for so a fifth arbitrary value doesn't get invented next time a new page is scaffolded, not a rule to retrofit onto every existing page.

## eslint-plugin-bl-design

Three rules, all shipped at `"warn"` by default (see `configs.recommended`):

- **`no-hardcoded-hex-color`** — flags any `#rgb`/`#rrggbb`/`#rrggbbaa` literal in source. Use a token instead.
- **`no-raw-arbitrary-tailwind`** — flags Tailwind arbitrary values whose bracket content is a bare length or hex (`text-[10px]`, `bg-[#fff]`, `min-h-[76px]`). Arbitrary values that reference a CSS variable (`text-[var(--bl-accent)]`, `bg-[radial-gradient(...,var(--bl-accent),...)]`) are explicitly allowed — those are token-driven, not scale escapes.
- **`no-hardcoded-tailwind-palette-color`** — flags Tailwind's named palette utilities (`bg-slate-500`, `text-gray-400`, `bg-emerald-50`, `ring-blue-200/50`, ...) used directly instead of a semantic token (`bg-accent`, `text-danger`, `bg-card`, ...). This was the single largest source of token bypass found in the August 2026 re-audit — over 1,600 occurrences each in india-platform and uae-platform — because neither of the other two rules catches a named class the way they catch a hex literal or an arbitrary value. Semantic token utilities are unaffected since they don't carry a numeric shade suffix.

Wired into `batchlane-global-platform`, `batchlane-india-platform`, `batchlane-uae-platform`, `BL-CATALOG-APP`, and `bl-app-template`'s `eslint.config.mjs`. See `CONTRIBUTING.md` for the exception policy and how to escalate a repo from `warn` to `error` once its baseline is clean.

## Why `file:` and not a real npm workspace

The five apps aren't currently set up as one npm workspace (each has its own git history, its own Vercel project, its own deploy pipeline). `file:` dependencies get us shared code without forcing a bigger monorepo restructure. The tradeoff: after editing anything in `packages/`, every consuming app needs `npm install` re-run to pick up the change (there's no live-reload across the `file:` boundary). If this becomes a real workflow pain, converting `bl-ecosystem/` into a proper npm/pnpm workspace is the next step — ask before doing it, it's a bigger structural change than anything else in here.

## Origin

This design system was extracted in August 2026 from a cross-repo design audit that found `batchlane-global-platform`, `batchlane-india-platform`, and `batchlane-uae-platform` had independently converged on the identical palette and Tailwind v4 architecture — real convergent evolution, just never consolidated. See `BL_Ecosystem_Design_Audit.docx` at the `bl-ecosystem` root for the full findings.
