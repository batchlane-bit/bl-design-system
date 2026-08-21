/**
 * Flags Tailwind's named palette utilities — `bg-slate-500`, `text-gray-400`,
 * `bg-emerald-50`, `border-red-300`, `ring-blue-200/50`, etc. — used directly
 * instead of a semantic token from @bl/design-tokens (`bg-accent`,
 * `text-danger`, `border-border`, ...).
 *
 * This is the third and largest bypass path found in the 2026-08 re-audit:
 * the hex-literal sweep (no-hardcoded-hex-color) and the raw-arbitrary-value
 * sweep (no-raw-arbitrary-tailwind) both worked, but named palette classes
 * were never addressed by either rule and turned out to be the single
 * biggest source of token bypass in the ecosystem — 1,686 occurrences across
 * 348 files in india-platform and 1,436 across 349 files in uae-platform
 * alone. A literal palette class is exactly as hard to re-theme or
 * dark-mode-adjust as a hex literal; it just doesn't look like one.
 *
 * Semantic token utilities (`bg-accent`, `text-danger`, `bg-sidebar-active`,
 * ...) are unaffected — they don't carry a numeric shade suffix, so this
 * rule's family+shade pattern never matches them.
 *
 * Deliberately NOT flagged here: bare `bg-white` / `text-black` / etc.
 * (no numeric shade — a separate, narrower policy already noted in
 * bl-design-tokens/src/theme.ts's file header) and non-color utilities that
 * happen to end in a number (`grid-cols-3`, `z-50`, `gap-4`) — the family
 * name list below is a closed set, so those never match.
 */

const COLOR_PREFIX = [
  "bg",
  "text",
  "border",
  "border-t",
  "border-b",
  "border-l",
  "border-r",
  "border-s",
  "border-e",
  "border-x",
  "border-y",
  "ring",
  "ring-offset",
  "fill",
  "stroke",
  "from",
  "via",
  "to",
  "divide-x",
  "divide-y",
  "placeholder",
  "caret",
  "decoration",
  "outline",
  "accent",
  "shadow",
].join("|");

const COLOR_FAMILY = [
  "slate",
  "gray",
  "zinc",
  "neutral",
  "stone",
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "pink",
  "rose",
].join("|");

const SHADE = "50|100|200|300|400|500|600|700|800|900|950";

const PALETTE_CLASS_RE = new RegExp(
  `\\b(?:${COLOR_PREFIX})-(?:${COLOR_FAMILY})-(?:${SHADE})\\b(?:/\\d{1,3})?`,
  "g"
);

function checkString(context, node, raw) {
  if (typeof raw !== "string") return;
  PALETTE_CLASS_RE.lastIndex = 0;
  let match;
  while ((match = PALETTE_CLASS_RE.exec(raw)) !== null) {
    context.report({
      node,
      messageId: "hardcodedPaletteColor",
      data: { full: match[0] },
    });
  }
}

/** @type {import("eslint").Rule.RuleModule} */
export default {
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow Tailwind's named palette color utilities (bg-slate-500, text-gray-400, ...) — use a semantic token from @bl/design-tokens instead.",
      url: "https://github.com/batchlane/bl-ecosystem/blob/main/CONTRIBUTING.md#lint-rules",
    },
    schema: [],
    messages: {
      hardcodedPaletteColor:
        "'{{full}}' bypasses the design token system with a raw Tailwind palette color. Use a semantic token instead: bg-accent/bg-brand/bg-card/bg-danger-soft etc. from @bl/design-tokens (see packages/README.md for the full list). If this is a genuine, reviewed exception, add `// eslint-disable-next-line bl-design/no-hardcoded-tailwind-palette-color -- <reason>`.",
    },
  },
  create(context) {
    return {
      Literal(node) {
        checkString(context, node, node.value);
      },
      TemplateElement(node) {
        checkString(context, node, node.value.raw);
      },
    };
  },
};
