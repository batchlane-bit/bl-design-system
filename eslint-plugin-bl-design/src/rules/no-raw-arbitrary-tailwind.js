/**
 * Flags Tailwind arbitrary-value utilities whose bracket content is a bare
 * pixel/rem/em/percentage length or a bare hex color — e.g. `text-[10px]`,
 * `w-[132px]`, `bg-[#1a2b4a]`, `min-h-[76px]`. These are the "escape hatch"
 * values that bypass both the design-token color system and the Tailwind
 * spacing/type scale, and were the single most common finding across every
 * repo in the 2026-08 design audit (100+ files per platform).
 *
 * Arbitrary values that reference a CSS custom property — e.g.
 * `text-[var(--bl-accent)]`, `bg-[radial-gradient(circle,var(--bl-accent)_0%,transparent_100%)]`,
 * `min-h-[var(--bl-public-nav-height)]` — are explicitly ALLOWED. Those are
 * token-driven, not scale escapes, and are a legitimate (sometimes
 * necessary) way to express gradients/derived values that the design-token
 * system's Tailwind utilities can't cover directly.
 *
 * If a genuinely-needed one-off length shows up repeatedly (the way
 * text-[10px]/text-[11px] did before becoming the shared `text-2xs`
 * utility), that's a signal to add it to @bl/design-tokens'
 * tailwind-theme.css as a named token, not to keep disabling this rule.
 */

const ARBITRARY_VALUE_RE = /\b[a-zA-Z][a-zA-Z0-9_-]*-\[([^[\]]+)\]/g;
const BARE_LENGTH_RE = /^-?\d+(\.\d+)?(px|rem|em|%|vh|vw|dvh|dvw|svh|svw)$/;
const BARE_HEX_RE = /^#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})$/;

function isRawEscape(value) {
  const trimmed = value.trim();
  return BARE_LENGTH_RE.test(trimmed) || BARE_HEX_RE.test(trimmed);
}

function checkString(context, node, raw) {
  if (typeof raw !== "string") return;
  ARBITRARY_VALUE_RE.lastIndex = 0;
  let match;
  while ((match = ARBITRARY_VALUE_RE.exec(raw)) !== null) {
    const bracketContent = match[1];
    if (isRawEscape(bracketContent)) {
      context.report({
        node,
        messageId: "rawArbitraryValue",
        data: { full: match[0], value: bracketContent.trim() },
      });
    }
  }
}

/** @type {import("eslint").Rule.RuleModule} */
export default {
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow raw pixel/rem/hex Tailwind arbitrary values — use the type/spacing scale or a token-driven arbitrary value (var(--bl-*)) instead.",
      url: "https://github.com/batchlane/bl-ecosystem/blob/main/CONTRIBUTING.md#lint-rules",
    },
    schema: [],
    messages: {
      rawArbitraryValue:
        "'{{full}}' bypasses the design system with a raw one-off value ('{{value}}'). Use a scale utility (text-xs, text-2xs, px-4, etc.) or, if a genuinely new one-off is needed, a token-driven arbitrary value like text-[var(--bl-accent)] instead. If this recurs elsewhere, consider adding a named token to @bl/design-tokens. Genuine exceptions: `// eslint-disable-next-line bl-design/no-raw-arbitrary-tailwind -- <reason>`.",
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
