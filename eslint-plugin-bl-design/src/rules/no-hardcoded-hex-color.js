/**
 * Flags hardcoded hex colors (#fff, #ffffff, #ffffffff) anywhere in source —
 * JSX className strings, style={{}} objects, template literals, plain
 * constants. The BL ecosystem's color palette lives in @bl/design-tokens
 * (src/colors.ts); every UI surface should reference a semantic token
 * (var(--bl-accent), the `accent`/`danger`/etc. Tailwind utilities, or
 * `getThemeColors()`/`cssVar()` for runtime JS) instead of a literal hex
 * value, so a palette change only has to happen in one place and dark mode
 * / theme-mode switching keeps working.
 *
 * This rule intentionally does NOT try to be clever about "is this really a
 * color context" — hex-shaped strings are rare outside color contexts, and
 * the false-positive cost of a `// eslint-disable-next-line` is much lower
 * than the false-negative cost of a hex color silently slipping back in
 * (see the .tc-* chip drift and dashboard-primitives.tsx findings from the
 * 2026-08 design audit that motivated this rule).
 *
 * Genuine exceptions (color-picker UI, one-off intentionally-distinct chart
 * accents, etc.) should get a disable comment with a one-line reason, same
 * as the exceptions already documented inline during the original sweep.
 */

const HEX_COLOR_RE = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b/;

function checkString(context, node, raw) {
  if (typeof raw !== "string") return;
  const match = HEX_COLOR_RE.exec(raw);
  if (match) {
    context.report({
      node,
      messageId: "hardcodedHex",
      data: { hex: match[0] },
    });
  }
}

/** @type {import("eslint").Rule.RuleModule} */
export default {
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow hardcoded hex colors — use a semantic token from @bl/design-tokens instead.",
      url: "https://github.com/batchlane/bl-ecosystem/blob/main/CONTRIBUTING.md#lint-rules",
    },
    schema: [],
    messages: {
      hardcodedHex:
        "Hardcoded color '{{hex}}' found. Use a semantic token from @bl/design-tokens (e.g. var(--bl-accent), the `accent`/`danger`/`success` Tailwind utilities, or getThemeColors()) instead. If this is a genuine, reviewed exception, add `// eslint-disable-next-line bl-design/no-hardcoded-hex-color -- <reason>`.",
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
