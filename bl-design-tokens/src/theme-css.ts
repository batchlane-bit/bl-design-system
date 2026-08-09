/**
 * Generates CSS custom-property blocks from colors.ts.
 * Inject once via a ThemeVariables component in each app's root layout —
 * keeps CSS in sync with TS across every BL app.
 */

import { themeColors, type ThemeColorToken } from "./colors";
import { CSS_VAR } from "./css-vars";

function paletteToCssDeclarations(mode: "light" | "dark"): string {
  const palette = themeColors[mode];
  return (Object.keys(CSS_VAR) as ThemeColorToken[])
    .map((token) => `  ${CSS_VAR[token]}: ${palette[token]};`)
    .join("\n");
}

/** Full `:root` / `.dark` variable blocks for inline `<style>` injection. */
export function generateThemeVariablesCss(): string {
  return `:root,
.light {
${paletteToCssDeclarations("light")}
  color-scheme: light;
}

.dark {
${paletteToCssDeclarations("dark")}
  color-scheme: dark;
}`;
}
